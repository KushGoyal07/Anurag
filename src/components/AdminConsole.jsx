import React, { useState } from 'react'
import { Shield, Users, Calendar, CreditCard, Package, FileText, Bell, HelpCircle, BarChart3 } from 'lucide-react'

const AdminConsole = () => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Dashboard Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800">Total Users</h4>
                <p className="text-2xl font-bold text-blue-600">1,247</p>
                <p className="text-sm text-blue-600">+12% from last month</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800">Active Bookings</h4>
                <p className="text-2xl font-bold text-green-600">89</p>
                <p className="text-sm text-green-600">+5% from last week</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-800">Revenue</h4>
                <p className="text-2xl font-bold text-yellow-600">€45,680</p>
                <p className="text-sm text-yellow-600">+8% from last month</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium text-purple-800">Suppliers</h4>
                <p className="text-2xl font-bold text-purple-600">156</p>
                <p className="text-sm text-purple-600">+3 new this week</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-4">Recent Activity</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">New booking created by Agent Smith</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Supplier "Paris Hotels" updated rates</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Payment processed for booking #1234</span>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-4">System Status</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API Status</span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Online</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Database</span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Healthy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Payment Gateway</span>
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      
      case 'users':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">User Management</h3>
            <div className="flex gap-4 mb-4">
              <button className="btn-primary">Add New User</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                Export Users
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Role</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">John Smith</td>
                    <td className="border border-gray-300 px-4 py-2">john@example.com</td>
                    <td className="border border-gray-300 px-4 py-2">Agent</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Active</span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Sarah Johnson</td>
                    <td className="border border-gray-300 px-4 py-2">sarah@supplier.com</td>
                    <td className="border border-gray-300 px-4 py-2">Supplier</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Active</span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )
      
      case 'bookings':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Booking Management</h3>
            <div className="flex gap-4 mb-4">
              <select className="form-select w-auto">
                <option>All Bookings</option>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Cancelled</option>
              </select>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                Export Report
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-300 px-4 py-2 text-left">Booking ID</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Agent</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Tour Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">#BK001</td>
                    <td className="border border-gray-300 px-4 py-2">John Smith</td>
                    <td className="border border-gray-300 px-4 py-2">European Adventure</td>
                    <td className="border border-gray-300 px-4 py-2">Oct 15, 2025</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">Pending</span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">View</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )
      
      case 'payments':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Payment & Financial Control</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800">Total Revenue</h4>
                <p className="text-2xl font-bold text-green-600">€125,450</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-800">Pending Payments</h4>
                <p className="text-2xl font-bold text-yellow-600">€8,920</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-medium text-red-800">Overdue</h4>
                <p className="text-2xl font-bold text-red-600">€1,250</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Commission Rate (%)
                </label>
                <input type="number" className="form-input w-32" placeholder="5.0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Payment Terms (Days)
                </label>
                <input type="number" className="form-input w-32" placeholder="30" />
              </div>
              <button className="btn-primary">Update Settings</button>
            </div>
          </div>
        )
      
      case 'products':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Product & Content Management</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Featured Destinations
                </label>
                <textarea className="form-input" rows="4" placeholder="Enter featured destinations..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Promotional Content
                </label>
                <textarea className="form-input" rows="4" placeholder="Enter promotional content..."></textarea>
              </div>
              <div className="flex gap-4">
                <button className="btn-primary">Update Content</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                  Preview Changes
                </button>
              </div>
            </div>
          </div>
        )
      
      case 'reports':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Reports & Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-4">Booking Trends</h4>
                <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-500">Chart Placeholder</span>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium mb-4">Revenue Analysis</h4>
                <div className="h-32 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-500">Chart Placeholder</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="btn-primary">Generate Report</button>
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                Export Data
              </button>
            </div>
          </div>
        )
      
      case 'notifications':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Notifications & Communications</h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">System Maintenance Scheduled</h4>
                  <span className="text-xs text-gray-500">2 hours ago</span>
                </div>
                <p className="text-gray-600 text-sm">Scheduled maintenance on Oct 1, 2025 from 2:00 AM - 4:00 AM UTC</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">New Supplier Registration</h4>
                  <span className="text-xs text-gray-500">1 day ago</span>
                </div>
                <p className="text-gray-600 text-sm">Alpine Tours Switzerland has registered as a new supplier</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Send Notification
                </label>
                <textarea className="form-input" rows="3" placeholder="Enter notification message..."></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Recipients
                </label>
                <select className="form-select">
                  <option>All Users</option>
                  <option>Agents Only</option>
                  <option>Suppliers Only</option>
                </select>
              </div>
              <button className="btn-primary">Send Notification</button>
            </div>
          </div>
        )
      
      default:
        return <div>Select a tab to view content</div>
    }
  }

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="section-title flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Admin Console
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
          <p className="text-gray-600">Administrator support and documentation:</p>
          <p className="text-gray-600">Email: admin@eufro.com</p>
          <p className="text-gray-600">Emergency: +1-800-EUFRO-ADMIN</p>
          <button className="btn-primary">Access Admin Docs</button>
        </div>
      </div>
    </div>
  )
}

export default AdminConsole
