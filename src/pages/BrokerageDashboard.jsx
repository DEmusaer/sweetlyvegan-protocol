import { useState } from 'react'

const initialLoads = [
  { id: 'SV-2401', shipper: 'Oatly UK Ltd', pickup: 'Mansfield, NG18', dropoff: 'London, E1', quote: 150, cost: 100, margin: 50, status: 'active' },
  { id: 'SV-2402', shipper: 'Beyond Meat Europe', pickup: 'Leicester, LE1', dropoff: 'Birmingham, B1', quote: 220, cost: 160, margin: 60, status: 'active' },
  { id: 'SV-2403', shipper: 'Plenish Drinks', pickup: 'Norwich, NR1', dropoff: 'Manchester, M1', quote: 310, cost: 220, margin: 90, status: 'completed' },
  { id: 'SV-2404', shipper: 'THIS! Foods', pickup: 'Nottingham, NG7', dropoff: 'Sheffield, S1', quote: 95, cost: 70, margin: 25, status: 'active' },
]

const rateCard = [
  { service: 'Small Pallet (up to 500kg)', min: 45, max: 120, note: 'Food-grade preferred' },
  { service: 'Medium Pallet (500-1000kg)', min: 80, max: 250, note: 'Ambient / chilled' },
  { service: 'Large Pallet (1000kg+)', min: 150, max: 400, note: 'Tail lift may be needed' },
  { service: 'FTL — Full Truck Load', min: 600, max: 1800, note: 'UK mainland' },
  { service: 'Express — Same Day', min: 120, max: 350, note: 'Priority booking' },
]

export default function BrokerageDashboard() {
  const [loads, setLoads] = useState(initialLoads)
  const [newLoad, setNewLoad] = useState({ shipper: '', pickup: '', dropoff: '', quote: 0, cost: 0 })

  const addLoad = () => {
    if (!newLoad.shipper) return
    const id = `SV-${2400 + loads.length + 1}`
    const load = {
      ...newLoad,
      id,
      quote: Number(newLoad.quote),
      cost: Number(newLoad.cost),
      margin: Number(newLoad.quote) - Number(newLoad.cost),
      status: 'active',
    }
    setLoads([load, ...loads])
    setNewLoad({ shipper: '', pickup: '', dropoff: '', quote: 0, cost: 0 })
  }

  const totalMargin = loads.reduce((sum, l) => sum + l.margin, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          Brokerage Operations
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: 'white' }}>
          Live Arbitrage Tracker
        </h1>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'Active Loads', value: loads.filter(l => l.status === 'active').length, color: '#5fc4ae' },
          { label: 'Total Loads', value: loads.length, color: '#96dccd' },
          { label: 'Total Revenue', value: `£${loads.reduce((s, l) => s + l.quote, 0)}`, color: '#d4a853' },
          { label: 'Net Margin (Total)', value: `£${totalMargin}`, color: '#34a088' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel" style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Add new load */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>
          ➕ Add New Load
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Shipper</label>
            <input className="protocol-input" placeholder="Customer name" value={newLoad.shipper} onChange={e => setNewLoad({ ...newLoad, shipper: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Pickup</label>
            <input className="protocol-input" placeholder="City, Postcode" value={newLoad.pickup} onChange={e => setNewLoad({ ...newLoad, pickup: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Dropoff</label>
            <input className="protocol-input" placeholder="City, Postcode" value={newLoad.dropoff} onChange={e => setNewLoad({ ...newLoad, dropoff: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Quote (£)</label>
            <input className="protocol-input" type="number" placeholder="0" value={newLoad.quote || ''} onChange={e => setNewLoad({ ...newLoad, quote: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Cost (£)</label>
            <input className="protocol-input" type="number" placeholder="0" value={newLoad.cost || ''} onChange={e => setNewLoad({ ...newLoad, cost: e.target.value })} />
          </div>
          <button className="protocol-btn" onClick={addLoad} style={{ padding: '10px 24px', whiteSpace: 'nowrap' }}>Add Load</button>
        </div>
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
              <th>Cost (£)</th>
              <th>Net Margin (£)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loads.map(load => (
              <tr key={load.id}>
                <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#5fc4ae' }}>{load.id}</td>
                <td style={{ fontWeight: 500 }}>{load.shipper}</td>
                <td style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>{load.pickup} → {load.dropoff}</td>
                <td style={{ fontWeight: 500 }}>£{load.quote}</td>
                <td style={{ fontWeight: 500 }}>£{load.cost}</td>
                <td style={{ fontWeight: 700, color: load.margin > 0 ? '#34a088' : '#ef4444' }}>£{load.margin}</td>
                <td>
                  <span className={`badge-${load.status === 'active' ? 'success' : 'warning'}`} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500 }}>
                    {load.status}
                  </span>
                </td>
              </tr>
            ))}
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