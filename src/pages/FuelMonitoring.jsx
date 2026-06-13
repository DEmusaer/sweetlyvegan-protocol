import { useState, useEffect, useCallback } from 'react'
import { listTanks, updateTank, toggleAutoDispatch } from '../api/tanks'

export default function FuelMonitoring() {
  const [tanks, setTanks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listTanks().then(data => { setTanks(data); setLoading(false) })
  }, [])

  // Simulate IoT — random fluctuation every 4 seconds
  useEffect(() => {
    if (loading || tanks.length === 0) return
    const interval = setInterval(() => {
      setTanks(prev => prev.map(tank => {
        const delta = (Math.random() - 0.5) * 2
        let newLevel = Math.max(0, Math.min(100, tank.level + delta))
        const status = newLevel > 50 ? 'safe' : newLevel > 20 ? 'warning' : 'critical'
        return { ...tank, level: Math.round(newLevel * 10) / 10, status }
      }))
    }, 4000)
    return () => clearInterval(interval)
  }, [loading, tanks.length])

  const toggleDispatch = useCallback(async (id, current) => {
    const updated = await toggleAutoDispatch(id, current)
    if (updated) setTanks(prev => prev.map(t => t.id === id ? { ...t, autoDispatch: !current } : t))
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
          Logistics as a Service
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: 'white' }}>
          Fuel Monitoring <span style={{ fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.3)' }}>— IoT Simulation</span>
        </h1>
      </div>

      {/* System status */}
      <div className="glass-panel" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34a088', display: 'inline-block', animation: 'pulse 2s infinite' }}></span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>IoT Sensor Network <span style={{ color: '#34a088' }}>Online</span></span>
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
          Simulating real-time fluctuations every 4s · {tanks.filter(t => t.autoDispatch).length} auto-dispatch active
        </div>
      </div>

      {/* Tank grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {tanks.map(tank => {
          const pct = Math.round((tank.level / 100) * tank.capacity)
          return (
            <div key={tank.id} className="glass-panel" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{tank.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Capacity: {tank.capacity.toLocaleString()} {tank.unit}</div>
                </div>
                <span className={`badge-${tank.status}`} style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 500, textTransform: 'capitalize' }}>
                  {tank.status}
                </span>
              </div>

              {/* Fuel level bar */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 22, fontWeight: 700, color: tank.status === 'safe' ? '#34a088' : tank.status === 'warning' ? '#d4a853' : '#ef4444' }}>
                    {tank.level}%
                  </span>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{pct.toLocaleString()} / {tank.capacity.toLocaleString()} {tank.unit}</span>
                </div>
                <div className="fuel-bar">
                  <div className={`fuel-bar-fill ${tank.status}`} style={{ width: `${tank.level}%` }} />
                </div>
              </div>

              {/* Auto-dispatch toggle */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                  Auto-Dispatch
                  {tank.autoDispatch && <span style={{ color: '#34a088', marginLeft: 4 }}>● Active</span>}
                </div>
                <label className="toggle">
                  <input type="checkbox" checked={tank.autoDispatch} onChange={() => toggleDispatch(tank.id, tank.autoDispatch)} />
                  <span className="slider" />
                </label>
              </div>

              {/* Volume indicator */}
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: 16 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                  Current Volume: <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{pct.toLocaleString()} {tank.unit}</span>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                  Remaining: <span style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{(tank.capacity - pct).toLocaleString()} {tank.unit}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}