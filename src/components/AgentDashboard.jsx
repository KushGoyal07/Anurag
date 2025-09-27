import React, { useState, useEffect } from 'react'
import { Plus, Trash2, Calendar, Users, MapPin } from 'lucide-react'
import { countries, hotels, transfers, sightseeing } from '../data/travelData'

const AgentDashboard = () => {
  const [formData, setFormData] = useState({
    agentName: '',
    tourName: '',
    adults: 1,
    children: 0,
    childAges: [],
    travelDate: '',
    countries: [
      {
        id: 1,
        country: '',
        city: '',
        checkinDate: '',
        checkoutDate: '',
        hotel: '',
        transfer: '',
        sightseeing: '',
        attractionTickets: '',
        trains: '',
        ferries: '',
        meals: ''
      }
    ]
  })

  const [quotationHistory, setQuotationHistory] = useState([])
  const [bookingStatus, setBookingStatus] = useState('Draft')

  useEffect(() => {
    const savedHistory = localStorage.getItem('quotationHistory')
    if (savedHistory) {
      setQuotationHistory(JSON.parse(savedHistory))
    }
  }, [])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))

    if (field === 'children') {
      const childAges = Array(parseInt(value) || 0).fill('')
      setFormData(prev => ({
        ...prev,
        childAges
      }))
    }
  }

  const handleCountryChange = (countryIndex, field, value) => {
    const updatedCountries = [...formData.countries]
    updatedCountries[countryIndex] = {
      ...updatedCountries[countryIndex],
      [field]: value
    }
    setFormData(prev => ({
      ...prev,
      countries: updatedCountries
    }))
  }

  const addCountry = () => {
    const newCountry = {
      id: formData.countries.length + 1,
      country: '',
      city: '',
      checkinDate: '',
      checkoutDate: '',
      hotel: '',
      transfer: '',
      sightseeing: '',
      attractionTickets: '',
      trains: '',
      ferries: '',
      meals: ''
    }
    setFormData(prev => ({
      ...prev,
      countries: [...prev.countries, newCountry]
    }))
  }

  const removeCountry = (index) => {
    if (formData.countries.length > 1) {
      const updatedCountries = formData.countries.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        countries: updatedCountries
      }))
    }
  }

  const getFilteredHotels = (country, city) => {
    return hotels.filter(hotel => 
      hotel.country === country && hotel.city === city
    )
  }

  const getFilteredTransfers = (country, city) => {
    return transfers.filter(transfer => 
      transfer.country === country && transfer.city === city
    )
  }

  const getFilteredSightseeing = (country, city) => {
    return sightseeing.filter(sight => 
      sight.country === country && sight.city === city
    )
  }

  const validateForm = () => {
    if (!formData.agentName || !formData.tourName || !formData.travelDate) {
      alert('Please fill in all required fields (Agent Name, Tour Name, Travel Date)')
      return false
    }
    return true
  }

  const createItinerary = () => {
    if (!validateForm()) return
    
    alert(`Itinerary generated for "${formData.tourName}" by ${formData.agentName}`)
    console.log('Itinerary Data:', formData)
  }

  const createQuotation = () => {
    if (!validateForm()) return
    
    const quotation = {
      id: Date.now(),
      tourName: formData.tourName,
      agentName: formData.agentName,
      date: new Date().toLocaleDateString(),
      status: 'Pending',
      totalGuests: formData.adults + formData.children
    }
    
    const updatedHistory = [...quotationHistory, quotation]
    setQuotationHistory(updatedHistory)
    localStorage.setItem('quotationHistory', JSON.stringify(updatedHistory))
    
    alert(`Quotation created for "${formData.tourName}"`)
    console.log('Quotation Data:', formData)
  }

  const confirmServices = () => {
    if (!validateForm()) return
    
    setBookingStatus('Confirmed')
    alert(`Services confirmed for "${formData.tourName}"`)
    console.log('Confirmed Services:', formData)
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="section-title flex items-center gap-2">
          <Users className="w-5 h-5" />
          Agent Dashboard
        </h2>
        
        <form className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Agent Name *
              </label>
              <input
                type="text"
                className="form-input"
                value={formData.agentName}
                onChange={(e) => handleInputChange('agentName', e.target.value)}
                placeholder="Enter agent name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tour/Trip Name *
              </label>
              <input
                type="text"
                className="form-input"
                value={formData.tourName}
                onChange={(e) => handleInputChange('tourName', e.target.value)}
                placeholder="Enter tour name"
              />
            </div>
          </div>

          {/* Guest Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adults
              </label>
              <input
                type="number"
                min="1"
                className="form-input"
                value={formData.adults}
                onChange={(e) => handleInputChange('adults', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Children
              </label>
              <input
                type="number"
                min="0"
                className="form-input"
                value={formData.children}
                onChange={(e) => handleInputChange('children', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Travel Date *
              </label>
              <input
                type="date"
                className="form-input"
                value={formData.travelDate}
                onChange={(e) => handleInputChange('travelDate', e.target.value)}
              />
            </div>
          </div>

          {/* Child Ages */}
          {formData.children > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Child Ages
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {formData.childAges.map((age, index) => (
                  <input
                    key={index}
                    type="number"
                    min="0"
                    max="17"
                    className="form-input"
                    placeholder={`Child ${index + 1} age`}
                    value={age}
                    onChange={(e) => {
                      const updatedAges = [...formData.childAges]
                      updatedAges[index] = e.target.value
                      setFormData(prev => ({ ...prev, childAges: updatedAges }))
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Countries Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-800 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Countries & Services
              </h3>
              <button
                type="button"
                onClick={addCountry}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Country
              </button>
            </div>

            {formData.countries.map((country, index) => (
              <div key={country.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-700">Country {index + 1}</h4>
                  {formData.countries.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCountry(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Country
                    </label>
                    <select
                      className="form-select"
                      value={country.country}
                      onChange={(e) => handleCountryChange(index, 'country', e.target.value)}
                    >
                      <option value="">Select Country</option>
                      {countries.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>
                    <select
                      className="form-select"
                      value={country.city}
                      onChange={(e) => handleCountryChange(index, 'city', e.target.value)}
                      disabled={!country.country}
                    >
                      <option value="">Select City</option>
                      {country.country &&
                        countries
                          .find((c) => c.name === country.country)
                          ?.cities.map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      className="form-input"
                      value={country.checkinDate}
                      onChange={(e) => handleCountryChange(index, 'checkinDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      className="form-input"
                      value={country.checkoutDate}
                      onChange={(e) => handleCountryChange(index, 'checkoutDate', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hotel
                    </label>
                    <select
                      className="form-select"
                      value={country.hotel}
                      onChange={(e) => handleCountryChange(index, 'hotel', e.target.value)}
                      disabled={!country.country || !country.city}
                    >
                      <option value="">Select Hotel</option>
                      {getFilteredHotels(country.country, country.city).map((hotel) => (
                        <option key={hotel.name} value={hotel.name}>
                          {hotel.name} - €{hotel.price}/night
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Transfer
                    </label>
                    <select
                      className="form-select"
                      value={country.transfer}
                      onChange={(e) => handleCountryChange(index, 'transfer', e.target.value)}
                      disabled={!country.country || !country.city}
                    >
                      <option value="">Select Transfer</option>
                      {getFilteredTransfers(country.country, country.city).map((transfer, idx) => (
                        <option key={idx} value={transfer.description}>
                          {transfer.description} - €{transfer.price2Pax}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Sightseeing
                    </label>
                    <select
                      className="form-select"
                      value={country.sightseeing}
                      onChange={(e) => handleCountryChange(index, 'sightseeing', e.target.value)}
                      disabled={!country.country || !country.city}
                    >
                      <option value="">Select Sightseeing</option>
                      {getFilteredSightseeing(country.country, country.city).map((sight) => (
                        <option key={sight.name} value={sight.name}>
                          {sight.name} - €{sight.priceAdult}/adult
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Attraction Tickets
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={country.attractionTickets}
                      onChange={(e) => handleCountryChange(index, 'attractionTickets', e.target.value)}
                      placeholder="Enter attraction tickets"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Trains
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={country.trains}
                      onChange={(e) => handleCountryChange(index, 'trains', e.target.value)}
                      placeholder="Enter train details"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Ferries
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={country.ferries}
                      onChange={(e) => handleCountryChange(index, 'ferries', e.target.value)}
                      placeholder="Enter ferry details"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meals
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      value={country.meals}
                      onChange={(e) => handleCountryChange(index, 'meals', e.target.value)}
                      placeholder="Enter meal preferences"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={createItinerary}
              className="btn-primary"
            >
              Create Itinerary
            </button>
            <button
              type="button"
              onClick={createQuotation}
              className="btn-primary"
            >
              Create Quotation
            </button>
            <button
              type="button"
              onClick={confirmServices}
              className="btn-primary"
            >
              Confirm Services
            </button>
          </div>
        </form>
      </div>

      {/* Terms and Notes */}
      <div className="card">
        <h3 className="section-title">Terms and Notes</h3>
        <div className="text-gray-600 space-y-2">
          <p>• All prices are subject to availability and confirmation</p>
          <p>• Cancellation policies apply as per supplier terms</p>
          <p>• Travel insurance is recommended for all bookings</p>
          <p>• Valid passport required for international travel</p>
          <p>• Prices may vary based on seasonal demand</p>
        </div>
      </div>

      {/* Quotation History */}
      <div className="card">
        <h3 className="section-title">Quotation History</h3>
        {quotationHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">Tour Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Agent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Date</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Guests</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {quotationHistory.map((quotation) => (
                  <tr key={quotation.id}>
                    <td className="border border-gray-300 px-4 py-2">{quotation.tourName}</td>
                    <td className="border border-gray-300 px-4 py-2">{quotation.agentName}</td>
                    <td className="border border-gray-300 px-4 py-2">{quotation.date}</td>
                    <td className="border border-gray-300 px-4 py-2">{quotation.totalGuests}</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">
                        {quotation.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No quotations created yet.</p>
        )}
      </div>

      {/* Booking Status Tracker */}
      <div className="card">
        <h3 className="section-title flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Booking Status Tracker
        </h3>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Current Status:</span>
          <span className={`px-3 py-1 rounded text-sm font-medium ${
            bookingStatus === 'Draft' ? 'bg-gray-100 text-gray-800' :
            bookingStatus === 'Confirmed' ? 'bg-green-100 text-green-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {bookingStatus}
          </span>
        </div>
      </div>
    </div>
  )
}

export default AgentDashboard
