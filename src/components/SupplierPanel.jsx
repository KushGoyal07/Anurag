import React, { useState } from 'react'
import { Building2, Package, Calendar, CreditCard, Star, FileText, HelpCircle } from 'lucide-react'

const SupplierPanel = () => {
  const [activeTab, setActiveTab] = useState('profile')

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Business Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input type="text" className="form-input" placeholder="Enter company name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Person
                </label>
                <input type="text" className="form-input" placeholder="Enter contact person" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input type="email" className="form-input" placeholder="Enter email" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input type="tel" className="form-input" placeholder="Enter phone number" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Business Address
              </label>
              <textarea className="form-input" rows="3" placeholder="Enter business address"></textarea>
            </div>
            <button className="btn-primary">Update Profile</button>
          </div>
        )
      
      case 'products':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Products & Services</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Service Type</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Rate</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hotel</td>
                    <td className="border border-gray-300 px-4 py-2">Luxury Hotel Paris</td>
                    <td className="border border-gray-300 px-4 py-2">€120/night</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Available</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Transfer</td>
                    <td className="border border-gray-300 px-4 py-2">Airport Transfer</td>
                    <td className="border border-gray-300 px-4 py-2">€50/trip</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Available</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button className="btn-primary">Add New Service</button>
          </div>
        )
      
      case 'bookings':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Booking Requests</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">European Tour Package</h4>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">Pending</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">Agent: John Smith | Guests: 4 | Date: Oct 15-25, 2025</p>
                <div className="flex gap-2">
                  <button className="btn-primary text-sm">Confirm Booking</button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                    Request Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'payments':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Payment & Invoice</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bank Account
                </label>
                <input type="text" className="form-input" placeholder="Enter bank account" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tax ID
                </label>
                <input type="text" className="form-input" placeholder="Enter tax ID" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Invoice #</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Amount</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">INV-001</td>
                    <td className="border border-gray-300 px-4 py-2">Sep 20, 2025</td>
                    <td className="border border-gray-300 px-4 py-2">€1,250</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Paid</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )
      
      case 'reviews':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Reviews & Feedback</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">5.0</span>
                </div>
                <p className="text-gray-700 mb-2">"Excellent service and professional handling of our group tour."</p>
                <p className="text-sm text-gray-500">- Agent: Sarah Johnson, Sep 15, 2025</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Respond to Reviews
              </label>
              <textarea className="form-input" rows="3" placeholder="Enter your response"></textarea>
              <button className="btn-primary mt-2">Submit Response</button>
            </div>
          </div>
        )
      
      case 'reports':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Reports</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800">Total Bookings</h4>
                <p className="text-2xl font-bold text-blue-600">24</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800">Revenue</h4>
                <p className="text-2xl font-bold text-green-600">€15,680</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-800">Pending</h4>
                <p className="text-2xl font-bold text-yellow-600">3</p>
              </div>
            </div>
          </div>
        )
      
      default:
        return <div>Select a tab to view content</div>
    }
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: Building2 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'reports', label: 'Reports', icon: FileText },
  ]

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="section-title flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Supplier Panel
        </h2>
        
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-success-500 text-success-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {renderTabContent()}
      </div>

      <div className="card">
        <h3 className="section-title flex items-center gap-2">
          <HelpCircle className="w-5 h-5" />
          Support & Help
        </h3>
        <div className="space-y-2">
          <p className="text-gray-600">Need assistance? Contact our support team:</p>
          <p className="text-gray-600">Email: support@eufro.com</p>
          <p className="text-gray-600">Phone: +1-800-EUFRO-HELP</p>
          <button className="btn-primary">Contact Support</button>
        </div>
      </div>
    </div>
  )
}

export default SupplierPanel
