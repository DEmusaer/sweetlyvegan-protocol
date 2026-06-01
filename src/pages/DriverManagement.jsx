import { useState } from 'react'

const initialDrivers = [
  { id: 1, name: 'Dave Simmons', phone: '07700 123456', vehicle: 'Mercedes Sprinter LWB', type: '3.5t Van', adr: true, available: true },
  { id: 2, name: 'Sarah Khan', phone: '07700 654321', vehicle: 'Ford Transit 350', type: '3.5t Van', adr: false, available: true },
  { id: 3, name: 'Mike O\'Brien', phone: '07700 789012', vehicle: 'MAN TGS 18.240', type: '7.5t Truck', adr: true, available: false },
  { id: 4, name: 'Emma Watson', phone: '07700 345678', vehicle: 'Iveco Daily 35C', type: '3.5t Van', adr: false, available: true },
  { id: 5, name: 'James Carter', phone: '07700 901234', vehicle: 'DAF LF 260', type: '12t Truck', adr: true, available: true },
]

export default function DriverManagement() {
  const [drivers, setDrivers] = useState(initialDrivers)
  const [newDriver, setNewDriver] = useState({ name: '', phone: '', vehicle: '', type: '3.5t Van', adr: false })

  const addDriver = () => {
    if (!newDriver.name) return
    setDrivers([...drivers, { ...newDriver, id: drivers.length + 1, available: true }])
    setNewDriver({ name: '', phone: '', vehicle: '', type: '3.5t Van', adr: false })
  }

  const toggleAvailable = (id) => {
    setDrivers(drivers.map(d => d.id === id ? { ...d, available: !d.available } : d))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          Fleet Resources
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: 'white' }}>
          Driver Management
        </h1>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'Total Drivers', value: drivers.length, color: '#96dccd' },
          { label: 'Available Now', value: drivers.filter(d => d.available).length, color: '#34a088' },
          { label: 'ADR Certified', value: drivers.filter(d => d.adr).length, color: '#d4a853' },
          { label: 'On Job', value: drivers.filter(d => !d.available).length, color: 'rgba(255,255,255,0.5)' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel" style={{ padding: '16px 20px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{stat.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Add driver */}
      <div className="glass-panel" style={{ padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>
          ➕ Register New Driver
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end' }}>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Name</label>
            <input className="protocol-input" placeholder="Driver name" value={newDriver.name} onChange={e => setNewDriver({ ...newDriver, name: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Phone</label>
            <input className="protocol-input" placeholder="Mobile number" value={newDriver.phone} onChange={e => setNewDriver({ ...newDriver, phone: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Vehicle</label>
            <input className="protocol-input" placeholder="Make & model" value={newDriver.vehicle} onChange={e => setNewDriver({ ...newDriver, vehicle: e.target.value })} />
          </div>
          <div>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>Vehicle Type</label>
            <select className="protocol-input" value={newDriver.type} onChange={e => setNewDriver({ ...newDriver, type: e.target.value })} style={{ appearance: 'auto' }}>
              <option style={{ background: '#0a1f1b' }}>3.5t Van</option>
              <option style={{ background: '#0a1f1b' }}>7.5t Truck</option>
              <option style={{ background: '#0a1f1b' }}>12t Truck</option>
              <option style={{ background: '#0a1f1b' }}>18t Truck</option>
              <option style={{ background: '#0a1f1b' }}>26t Truck</option>
              <option style={{ background: '#0a1f1b' }}>44t HGV</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'end', paddingBottom: 2 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
              <input type="checkbox" checked={newDriver.adr} onChange={e => setNewDriver({ ...newDriver, adr: e.target.checked })} style={{ accentColor: '#267a68' }} />
              ADR
            </label>
            <button className="protocol-btn" onClick={addDriver}>Register</button>
          </div>
        </div>
      </div>

      {/* Driver table */}
      <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
        <table className="protocol-table">
          <thead>
            <tr>
              <th>Driver</th>
              <th>Contact</th>
              <th>Vehicle</th>
              <th>Type</th>
              <th>ADR</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {drivers.map(driver => (
              <tr key={driver.id}>
                <td style={{ fontWeight: 500 }}>{driver.name}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{driver.phone}</td>
                <td style={{ color: 'rgba(255,255,255,0.6)' }}>{driver.vehicle}</td>
                <td><span style={{ padding: '2px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.06)', fontSize: 12 }}>{driver.type}</span></td>
                <td>
                  {driver.adr
                    ? <span className="badge-success" style={{ padding: '2px 8px', borderRadius: 12, fontSize: 11 }}>✓ ADR</span>
                    : <span style={{ padding: '2px 8px', borderRadius: 12, fontSize: 11, background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.3)' }}>—</span>
                  }
                </td>
                <td>
                  <span className={`badge-${driver.available ? 'success' : 'warning'}`} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500 }}>
                    {driver.available ? 'Available' : 'On Job'}
                  </span>
                </td>
                <td>
                  <button
                    className={`protocol-btn-${driver.available ? 'secondary' : ''}`}
                    style={{ padding: '4px 12px', fontSize: 11, background: driver.available ? 'transparent' : undefined, border: driver.available ? '1px solid rgba(255,255,255,0.1)' : undefined }}
                    onClick={() => toggleAvailable(driver.id)}
                  >
                    {driver.available ? 'Mark Busy' : 'Mark Free'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}