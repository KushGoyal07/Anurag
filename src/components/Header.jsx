import React from 'react'

const Header = ({ activeSection, setActiveSection }) => {
  return (
    <header className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold">€ufro SmartAgent</h1>
            <p className="text-gray-300 text-sm mt-1">
              Empowering the B2B Travel Ecosystem through Smart Connectivity
            </p>
            <p className="text-gray-400 text-xs mt-1">A Preferred DMC Network Company</p>
          </div>
          
          <nav className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveSection('agent')}
              className={`px-4 py-2 rounded transition-colors ${
                activeSection === 'agent'
                  ? 'bg-success-500 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              Agent Dashboard
            </button>
            <button
              onClick={() => setActiveSection('supplier')}
              className={`px-4 py-2 rounded transition-colors ${
                activeSection === 'supplier'
                  ? 'bg-success-500 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              Supplier Panel
            </button>
            <button
              onClick={() => setActiveSection('admin')}
              className={`px-4 py-2 rounded transition-colors ${
                activeSection === 'admin'
                  ? 'bg-success-500 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              Admin Console
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
