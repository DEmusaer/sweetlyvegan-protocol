import { useState, useMemo, useEffect, useCallback } from 'react'
import QuoteGenerator from '../components/QuoteGenerator'
import { listLoads, createLoad, removeLoad, calcMargin } from '../api/loads'

const rateCard = [
  { service: 'Small Pallet (up to 500kg)', min: 45, max: 120, note: 'Food-grade preferred' },
  { service: 'Medium Pallet (500-1000kg)', min: 80, max: 250, note: 'Ambient / chilled' },
  { service: 'Large Pallet (1000kg+)', min: 150, max: 400, note: 'Tail lift may be needed' },
  { service: 'FTL — Full Truck Load', min: 600, max: 1800, note: 'UK mainland' },
  { service: 'Express — Same Day', min: 120, max: 350, note: 'Priority booking' },
]

const VAT_RATE = 0.20

function calcVat(amount) {
  return Math.round((Number(amount) || 0) * VAT_RATE * 100) / 100
}

export default function BrokerageDashboard() {
  const [loads, setLoads] = useState([])
  const [loading, setLoading] = useState(true)
  const [newLoad, setNewLoad] = useState({ shipper: '', pickup: '', dropoff: '', quote: '', cost: '' })
  const [formError, setFormError] = useState('')

  // ── Fetch loads on mount ──
  useEffect(() => {
    listLoads().then(data => {
      setLoads(data)
      setLoading(false)
    })
  }, [])

  // ── Computed stats ──
  const stats = useMemo(() => {
    const active = loads.filter(l => l.status === 'active')
    const totalRevenue = loads.reduce((s, l) => s + (Number(l.quote) || 0), 0)
    const totalCost = loads.reduce((s, l) => s + (Number(l.cost) || 0), 0)
    const totalMargin = loads.reduce((s, l) => s + (calcMargin(l.quote, l.cost)), 0)
    return {
      activeCount: active.length,
      totalCount: loads.length,
      revenue: totalRevenue,
      cost: totalCost,
      margin: totalMargin,
      marginPct: totalRevenue > 0 ? ((totalMargin / totalRevenue) * 100).toFixed(1) : '0.0',
      vatTotal: calcVat(totalRevenue),
    }
  }, [loads])

  // ── Add load handler ──
  const handleAddLoad = useCallback(async () => {
    setFormError('')
    if (!newLoad.shipper.trim()) { setFormError('Please enter a shipper/customer name.'); return }
    if (!newLoad.pickup.trim() || !newLoad.dropoff.trim()) { setFormError('Please enter both pickup and dropoff locations.'); return }
    const quote = Number(newLoad.quote)
    const cost = Number(newLoad.cost)
    if (isNaN(quote) || quote <= 0) { setFormError('Please enter a valid quote amount (£).'); return }
    if (isNaN(cost) || cost <= 0) { setFormError('Please enter a valid carrier cost (£).'); return }

    const load = await createLoad({
      shipper: newLoad.shipper.trim(),
      pickup: newLoad.pickup.trim(),
      dropoff: newLoad.dropoff.trim(),
      quote,
      cost,
    })
    if (load) {
      setLoads(prev => [load, ...prev])
      setNewLoad({ shipper: '', pickup: '', dropoff: '', quote: '', cost: '' })
    }
  }, [newLoad])

  // ── Remove load handler ──
  const handleRemoveLoad = useCallback(async (id) => {
    const ok = await removeLoad(id)
    if (ok) setLoads(prev => prev.filter(l => l.id !== id))
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          Brokerage Operations — Autonomous Arbitrage Engine
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: 'white' }}>
          Live Arbitrage Tracker
        </h1>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {[
          { label: 'Active Loads', value: stats.activeCount, color: '#5fc4ae' },
          { label: 'Total Loads', value: stats.totalCount, color: '#96dccd' },
          { label: 'Total Revenue', value: `£${stats.revenue.toFixed(2)}`, color: '#d4a853' },
          { label: 'Total Costs', value: `£${stats.cost.toFixed(2)}`, color: 'rgba(255,255,255,0.5)' },
          { label: 'Net Margin', value: `£${stats.margin.toFixed(2)} (${stats.marginPct}%)`, color: stats.margin >= 0 ? '#34a088' : '#ef4444' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel" style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Quick VAT / Margin insight */}
      <div className="glass-panel-light" style={{ padding: '12px 20px', display: 'flex', gap: 32, alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          VAT (20%) on Revenue: <strong style={{ color: '#d4a853' }}>£{stats.vatTotal.toFixed(2)}</strong>
        </span>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          Revenue (excl. VAT): <strong style={{ color: 'white' }}>£{(stats.revenue - stats.vatTotal).toFixed(2)}</strong>
        </span>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          Avg Margin/Load: <strong style={{ color: stats.margin >= 0 ? '#34a088' : '#ef4444' }}>
            £{stats.totalCount > 0 ? (stats.margin / stats.totalCount).toFixed(2) : '0.00'}
          </strong>
        </span>
      </div>

      {/* Add new load */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>
          ➕ Add New Load
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Shipper *</label>
            <input className="protocol-input" placeholder="Customer name" value={newLoad.shipper}
              onChange={e => { setFormError(''); setNewLoad({ ...newLoad, shipper: e.target.value }) }} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Pickup *</label>
            <input className="protocol-input" placeholder="City, Postcode" value={newLoad.pickup}
              onChange={e => { setFormError(''); setNewLoad({ ...newLoad, pickup: e.target.value }) }} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Dropoff *</label>
            <input className="protocol-input" placeholder="City, Postcode" value={newLoad.dropoff}
              onChange={e => { setFormError(''); setNewLoad({ ...newLoad, dropoff: e.target.value }) }} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Quote (£) *</label>
            <input className="protocol-input" type="number" step="0.01" min="0" placeholder="0.00" value={newLoad.quote}
              onChange={e => { setFormError(''); setNewLoad({ ...newLoad, quote: e.target.value }) }} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Carrier Cost (£) *</label>
            <input className="protocol-input" type="number" step="0.01" min="0" placeholder="0.00" value={newLoad.cost}
              onChange={e => { setFormError(''); setNewLoad({ ...newLoad, cost: e.target.value }) }} />
          </div>
          <button className="protocol-btn" onClick={handleAddLoad} style={{ padding: '10px 24px', whiteSpace: 'nowrap' }}>Add Load</button>
        </div>
        {formError && (
          <div style={{ marginTop: 10, fontSize: 12, color: '#ef4444', background: 'rgba(239,68,68,0.1)', padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)' }}>
            ⚠ {formError}
          </div>
        )}
      </div>

      {/* Loads table */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="protocol-table">
          <thead>
            <tr>
              <th>Load ID</th>
              <th>Shipper</th>
              <th>Pickup → Dropoff</th>
              <th>Quote (£)</th>
              <th>Carrier Cost (£)</th>
              <th>VAT (20%)</th>
              <th>Net Margin (£)</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255,255,255,0.3)' }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>⏳</div>
                <div style={{ fontSize: 14 }}>Loading loads...</div>
              </td></tr>
            ) : loads.length === 0 ? (
              <tr><td colSpan={9} style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255,255,255,0.3)' }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>📭</div>
                <div style={{ fontSize: 14 }}>No loads tracked yet</div>
                <div style={{ fontSize: 12, marginTop: 4 }}>Add your first shipment above to start tracking arbitrage</div>
              </td></tr>
            ) : (loads.map(load => {
              const vat = calcVat(load.quote)
              const marginPct = load.quote > 0 ? ((load.margin / load.quote) * 100).toFixed(1) : '0.0'
              return (
                <tr key={load.id}>
                  <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#5fc4ae' }}>{load.id}</td>
                  <td style={{ fontWeight: 500 }}>{load.shipper}</td>
                  <td style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>{load.pickup} → {load.dropoff}</td>
                  <td style={{ fontWeight: 500 }}>£{Number(load.quote).toFixed(2)}</td>
                  <td style={{ fontWeight: 500 }}>£{Number(load.cost).toFixed(2)}</td>
                  <td style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>£{vat.toFixed(2)}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: calcMargin(load.quote, load.cost) >= 0 ? '#34a088' : '#ef4444' }}>
                      £{calcMargin(load.quote, load.cost).toFixed(2)}
                    </span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginLeft: 4 }}>({marginPct}%)</span>
                  </td>
                  <td>
                    <span className={`badge-${load.status === 'active' ? 'success' : 'warning'}`}
                      style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500 }}>
                      {load.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <QuoteGenerator load={load} />
                      <button onClick={() => handleRemoveLoad(load.id)}
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 6, padding: '4px 8px', color: '#ef4444', fontSize: 11, cursor: 'pointer', fontFamily: "'Inter', sans-serif" }}
                        title="Remove load">✕</button>
                    </div>
                  </td>
                </tr>
              )
            }))}
          </tbody>
        </table>
      </div>

      {/* Rate Card */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
          📊 Digital Rate Card — 2026 UK Market Rates
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
          {rateCard.map(rate => (
            <div key={rate.service} className="glass-panel-light" style={{ padding: '14px 16px' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginBottom: 6 }}>{rate.service}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#34a088' }}>£{rate.min} – £{rate.max}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 4 }}>{rate.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Vegan Verified CRM */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
          🌱 Vegan Verified CRM — Shippers
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {[
            { name: 'Oatly UK Ltd', type: 'Oat Milk', verified: true, since: '2026' },
            { name: 'Beyond Meat Europe', type: 'Plant Protein', verified: true, since: '2026' },
            { name: 'Plenish Drinks', type: 'Plant Milks', verified: true, since: '2025' },
            { name: 'THIS! Foods', type: 'Vegan Meat', verified: true, since: '2026' },
            { name: 'LoveRaw', type: 'Vegan Chocolate', verified: false, since: '' },
          ].map(c => (
            <div key={c.name} className="glass-panel-light" style={{ padding: '14px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 14 }}>{c.verified ? '✅' : '⚪'}</span>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{c.name}</div>
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginLeft: 22 }}>
                {c.type}{c.since ? ` · Since ${c.since}` : ''}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}