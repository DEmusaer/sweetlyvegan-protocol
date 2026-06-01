import { useState } from 'react'

const initialTenders = [
  {
    id: 1,
    title: 'Nottinghamshire County Council — School Meals Delivery',
    portal: 'East Midlands Tenders',
    url: 'https://www.eastmidstenders.org.uk',
    deadline: '2026-05-15',
    value: '£120,000',
    status: 'open',
    notes: 'Requires food-grade vehicles, allergen segregation',
  },
  {
    id: 2,
    title: 'Vegan Food UK — National Distribution Contract',
    portal: 'Contracts Finder',
    url: 'https://www.gov.uk/contracts-finder',
    deadline: '2026-04-28',
    value: '£350,000',
    status: 'open',
    notes: 'Ambient & chilled, vegan-compliant only',
  },
  {
    id: 3,
    title: 'Leicester City Council — Sustainable Freight',
    portal: 'East Midlands Tenders',
    url: 'https://www.eastmidstenders.org.uk',
    deadline: '2026-06-01',
    value: '£75,000',
    status: 'open',
    notes: 'Low-emission vehicles preferred',
  },
  {
    id: 4,
    title: 'Ocado Group — Regional Haulage',
    portal: 'TED (Tenders Electronic Daily)',
    url: 'https://ted.europa.eu',
    deadline: '2026-03-30',
    value: '£500,000',
    status: 'closing',
    notes: 'FTL, London/Midlands routes',
  },
  {
    id: 5,
    title: 'M&S Food — Vegan Range Logistics',
    portal: 'Supply Chain UK',
    url: 'https://www.supplychainuk.com',
    deadline: '2026-07-10',
    value: '£200,000',
    status: 'open',
    notes: 'Cross-contamination prevention mandatory',
  },
]

export default function TenderTracker() {
  const [tenders, setTenders] = useState(initialTenders)
  const [newTender, setNewTender] = useState({ title: '', portal: '', url: '', deadline: '', value: '', notes: '' })

  const addTender = () => {
    if (!newTender.title) return
    setTenders([...tenders, { ...newTender, id: tenders.length + 1, status: 'open' }])
    setNewTender({ title: '', portal: '', url: '', deadline: '', value: '', notes: '' })
  }

  const statusColor = (s) => {
    if (s === 'open') return '#34a088'
    if (s === 'closing') return '#d4a853'
    return '#ef4444'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          Business Development
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: 'white' }}>
          Tender Tracker
        </h1>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'Open Tenders', value: tenders.filter(t => t.status === 'open').length, color: '#34a088' },
          { label: 'Closing Soon', value: tenders.filter(t => t.status === 'closing').length, color: '#d4a853' },
          { label: 'Total Value (Open)', value: `£${tenders.filter(t => t.status === 'open').reduce((s, t) => s + parseInt(t.value.replace(/[£,]/g, '') || '0'), 0).toLocaleString()}`, color: '#5fc4ae' },
          { label: 'Active Portals', value: [...new Set(tenders.map(t => t.portal))].length, color: '#96dccd' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel" style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Add tender */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>
          ➕ Track New Tender
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Title</label>
            <input className="protocol-input" placeholder="Tender description" value={newTender.title} onChange={e => setNewTender({ ...newTender, title: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Portal</label>
            <input className="protocol-input" placeholder="e.g. East Midlands Tenders" value={newTender.portal} onChange={e => setNewTender({ ...newTender, portal: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Deadline</label>
            <input className="protocol-input" type="date" value={newTender.deadline} onChange={e => setNewTender({ ...newTender, deadline: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Value (£)</label>
            <input className="protocol-input" placeholder="e.g. £120,000" value={newTender.value} onChange={e => setNewTender({ ...newTender, value: e.target.value })} />
          </div>
          <button className="protocol-btn" onClick={addTender} style={{ padding: '10px 20px' }}>Track</button>
        </div>
        <div style={{ marginTop: 10 }}>
          <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Notes / URL</label>
          <input className="protocol-input" placeholder="URL or key details" value={newTender.notes} onChange={e => setNewTender({ ...newTender, notes: e.target.value })} />
        </div>
      </div>

      {/* Tenders list */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="protocol-table">
          <thead>
            <tr>
              <th>Tender</th>
              <th>Portal</th>
              <th>Deadline</th>
              <th>Value</th>
              <th>Status</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {tenders.map(tender => (
              <tr key={tender.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{tender.title}</div>
                  {tender.notes && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{tender.notes}</div>}
                </td>
                <td style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{tender.portal}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 13 }}>
                  {new Date(tender.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
                <td style={{ fontWeight: 600, color: '#d4a853' }}>{tender.value}</td>
                <td>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 500,
                    background: `${statusColor(tender.status)}15`,
                    color: statusColor(tender.status),
                    border: `1px solid ${statusColor(tender.status)}40`,
                    textTransform: 'capitalize',
                  }}>
                    {tender.status}
                  </span>
                </td>
                <td>
                  <a
                    href={tender.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="protocol-btn-secondary"
                    style={{ padding: '4px 12px', fontSize: 11, textDecoration: 'none', display: 'inline-block' }}
                  >
                    Open ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}