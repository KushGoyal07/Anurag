import React, { useState } from 'react'
import Header from './components/Header'
import AgentDashboard from './components/AgentDashboard'
import SupplierPanel from './components/SupplierPanel'
import AdminConsole from './components/AdminConsole'

function App() {
  const [activeSection, setActiveSection] = useState('agent')

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'agent':
        return <AgentDashboard />
      case 'supplier':
        return <SupplierPanel />
      case 'admin':
        return <AdminConsole />
      default:
        return <AgentDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="container mx-auto py-8">
        {renderActiveSection()}
      </main>
    </div>
  )
}

export default App
