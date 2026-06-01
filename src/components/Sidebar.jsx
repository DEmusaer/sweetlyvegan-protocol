import { useMemo } from 'react'

const tabs = [
  { id: 'brokerage', label: 'Brokerage Dashboard', icon: '📦' },
  { id: 'drivers', label: 'Driver Management', icon: '🚛' },
  { id: 'fuel', label: 'Fuel Monitoring', icon: '⛽' },
  { id: 'tenders', label: 'Tender Tracker', icon: '📋' },
]

export default function Sidebar({ activeTab, onTabChange }) {
  const navItems = useMemo(() => tabs, [])

  return (
    <aside className="glass-panel" style={{
      width: 240,
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      borderRadius: 0,
      border: 'none',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 40, padding: '0 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 28 }}>🌿</span>
          <div>
            <div className="logo-text" style={{ fontSize: 18, lineHeight: 1.2 }}>
              Sweetlyvegan
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              Protocol Control Tower
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map(tab => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                background: isActive
                  ? 'rgba(52, 160, 136, 0.15)'
                  : 'transparent',
                color: isActive ? '#5fc4ae' : 'rgba(255,255,255,0.55)',
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left',
                width: '100%',
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.background = 'transparent'
              }}
            >
              <span style={{ fontSize: 16 }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '16px 8px 0',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        fontSize: 11,
        color: 'rgba(255,255,255,0.25)',
      }}>
        <div>Sweetlyvegan Protocol Ltd.</div>
        <div style={{ marginTop: 2 }}>Class 35 · Class 42</div>
      </div>
    </aside>
  )
}