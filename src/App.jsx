// src/App.jsx
import { useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('idle') // idle, submitting, success, error
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_contact: '',
    pickup_location: '',
    destination: '',
    start_date: '',
    end_date: '',
    passenger_count: 1
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleNext = () => setStep(2)
  const handleBack = () => setStep(1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    const { error } = await supabase
      .from('booking_requests')
      .insert([{
        ...formData,
        passenger_count: parseInt(formData.passenger_count),
        status: 'Pending'
      }])

    if (error) {
      console.error('Error submitting booking:', error)
      setStatus('error')
    } else {
      setStatus('success')
      setStep(1)
      setFormData({
        customer_name: '', customer_contact: '', pickup_location: '',
        destination: '', start_date: '', end_date: '', passenger_count: 1
      })
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans text-gray-800">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 transform transition-all">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-900 mb-2">Plan Your Journey</h1>
          <p className="text-gray-500 text-sm">
            {step === 1 ? "Let's start with your details." : "Tell us about your trip."}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-2 mb-8">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-500 ease-in-out" 
            style={{ width: step === 1 ? '50%' : '100%' }}
          ></div>
        </div>

        {/* Alerts */}
        {status === 'success' && (
          <div className="mb-6 p-4 bg-green-100 border border-green-200 text-green-800 rounded-xl text-sm text-center animate-pulse">
            <strong>Success!</strong> Your request is sent. We'll be in touch soon.
          </div>
        )}
        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-100 border border-red-200 text-red-800 rounded-xl text-sm text-center">
            <strong>Oops!</strong> Something went wrong. Please try again.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* STEP 1: CONTACT INFO */}
          <div className={`${step === 1 ? 'block' : 'hidden'} space-y-5 animate-fade-in`}>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
              <input 
                type="text" name="customer_name" required={step===1} 
                value={formData.customer_name} onChange={handleChange} 
                placeholder="Juan Dela Cruz"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Contact Number</label>
              <input 
                type="tel" name="customer_contact" required={step===1} 
                value={formData.customer_contact} onChange={handleChange} 
                placeholder="0917 123 4567"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
              />
            </div>
            <button 
              type="button" onClick={handleNext}
              disabled={!formData.customer_name || !formData.customer_contact}
              className="w-full mt-4 py-3 px-4 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next Step &rarr;
            </button>
          </div>

          {/* STEP 2: TRIP DETAILS */}
          <div className={`${step === 2 ? 'block' : 'hidden'} space-y-5 animate-fade-in`}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Pickup</label>
                <input 
                  type="text" name="pickup_location" required={step===2} 
                  value={formData.pickup_location} onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Dropoff</label>
                <input 
                  type="text" name="destination" required={step===2} 
                  value={formData.destination} onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Start Date</label>
                <input 
                  type="date" name="start_date" required={step===2} 
                  value={formData.start_date} onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">End Date</label>
                <input 
                  type="date" name="end_date" required={step===2} 
                  value={formData.end_date} onChange={handleChange} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Passengers</label>
              <input 
                type="number" name="passenger_count" min="1" max="60" required={step===2} 
                value={formData.passenger_count} onChange={handleChange} 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent focus:bg-white transition-all outline-none"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                type="button" onClick={handleBack}
                className="w-1/3 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all"
              >
                &larr; Back
              </button>
              <button 
                type="submit" disabled={status === 'submitting'}
                className="w-2/3 py-3 px-4 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-70 flex justify-center items-center"
              >
                {status === 'submitting' ? (
                  <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"></span>
                ) : null}
                {status === 'submitting' ? 'Sending...' : 'Request Booking'}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  )
}

export default App