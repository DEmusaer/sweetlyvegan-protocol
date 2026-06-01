import { useState, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import BrokerageDashboard from './pages/BrokerageDashboard'
import DriverManagement from './pages/DriverManagement'
import FuelMonitoring from './pages/FuelMonitoring'
import TenderTracker from './pages/TenderTracker'

export default function App() {
  const [activeTab, setActiveTab] = useState('brokerage')

  const handleTabChange = useCallback((tab) => setActiveTab(tab), [])

  const renderPage = () => {
    switch (activeTab) {
      case 'brokerage': return <BrokerageDashboard />
      case 'drivers': return <DriverManagement />
      case 'fuel': return <FuelMonitoring />
      case 'tenders': return <TenderTracker />
      default: return <BrokerageDashboard />
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a1f1b' }}>
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      <main style={{
        flex: 1,
        padding: '32px 40px',
        overflowY: 'auto',
        maxHeight: '100vh',
      }}>
        {renderPage()}
      </main>
    </div>
  )
}