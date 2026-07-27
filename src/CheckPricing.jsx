import React, { useState } from 'react'

const CheckPricing = () => {
  const [pickupAddress, setPickupAddress] = useState('')
  const [truckType, setTruckType] = useState('')
  const [loadWeight, setLoadWeight] = useState('')
  const [totalDistanceKm, setTotalDistanceKm] = useState('')
  const [estimatedDurationHours, setEstimatedDurationHours] = useState('')
  const [stops, setStops] = useState([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [quote, setQuote] = useState(null)

  const truckTypeOptions = [
    { value: 'frozen', label: 'Frozen', range: '-25°C to 0°C', icon: "src/assets/frozen.png" },
    { value: 'chiller', label: 'Chiller', range: '0°C to 25°C', icon: "src/assets/chiller.png" },
    { value: 'tropical', label: 'Dry', range: '25°C and above', icon: "src/assets/dry.png" },
  ]

  const addStop = () => {
    setStops([...stops, ''])
  }

  const removeStop = (index) => {
    setStops(stops.filter((_, i) => i !== index))
  }

  const updateStop = (index, value) => {
    const updated = [...stops]
    updated[index] = value
    setStops(updated)
  }

  const formatCurrency = (value) => {
    return '₹' + Number(value).toLocaleString('en-IN')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setQuote(null)

    const cleanedStops = stops
      .map((address) => address.trim())
      .filter((address) => address.length > 0)
      .map((address) => ({ address }))

    const payload = {
      pickupAddress,
      truckType,
      loadWeight: Number(loadWeight),
      totalDistanceKm: Number(totalDistanceKm),
      estimatedDurationHours: Number(estimatedDurationHours),
      ...(cleanedStops.length > 0 ? { stops: cleanedStops } : {}),
    }

    setLoading(true)
    try {
      const response = await fetch('https://architectural-cite-preparation-eva.trycloudflare.com/api/pricing/public-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not estimate quote. Try again.')
      }

      setQuote(result.data)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleBook = () => {
    if (!quote) return
    window.location.href = `/book-truck?quoteId=${encodeURIComponent(quote.quoteId)}`
  }

  return (
    <div className="scroll-auto">
      <main className="">
        <form onSubmit={handleSubmit} className="md:p-8 space-y-6">

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="pickupAddress" className="block text-sm font-medium text-gray-700 mb-1">
                Pickup address
              </label>
              <input
                id="pickupAddress"
                type="text"
                required
                placeholder="Enter pickup location"
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="loadWeight" className="block text-sm font-medium text-gray-700 mb-1">
                Cargo weight (kg)
              </label>
              <input
                id="loadWeight"
                type="number"
                required
                min="1"
                placeholder="e.g. 850"
                value={loadWeight}
                onChange={(e) => setLoadWeight(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="totalDistanceKm" className="block text-sm font-medium text-gray-700 mb-1">
                Total distance (km)
              </label>
              <input
                id="totalDistanceKm"
                type="number"
                required
                min="1"
                placeholder="e.g. 34"
                value={totalDistanceKm}
                onChange={(e) => setTotalDistanceKm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="estimatedDurationHours" className="block text-sm font-medium text-gray-700 mb-1">
                Estimated duration (hours)
              </label>
              <input
                id="estimatedDurationHours"
                type="number"
                required
                min="1"
                placeholder="e.g. 4"
                value={estimatedDurationHours}
                onChange={(e) => setEstimatedDurationHours(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Truck type selector cards */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Truck type
            </label>
            <div className="grid grid-cols-3 gap-4">
              {truckTypeOptions.map((option) => {
                const Icon = option.icon
                const isSelected = truckType === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTruckType(option.value)}
                    className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center transition ${
                      isSelected
                        ? 'border-primary bg-primary/10 ring-2 ring-primary'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <img src={Icon}
                      className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-gray-500'}`}
                    />
                    <span className="font-semibold text-gray-900 text-sm">{option.label}</span>
                    <span className="text-xs text-gray-500">{option.range}</span>
                  </button>
                )
              })}
            </div>
            {/* hidden input keeps required-field semantics without a native select */}
            <input type="hidden" required value={truckType} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Delivery stops <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <button type="button" onClick={addStop} className="text-sm text-primary font-medium hover:underline">
                + Add stop
              </button>
            </div>
            <div className="space-y-3">
              {stops.map((address, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Stop address"
                    value={address}
                    onChange={(e) => updateStop(index, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => removeStop(index)}
                    aria-label="Remove stop"
                    className="text-gray-400 hover:text-secondary p-2"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-secondary">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-secondary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Calculating...' : 'Get price estimate'}
          </button>
        </form>

        {quote && (
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Your estimated quote</h2>
              <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                {quote.quoteStatus}
              </span>
            </div>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between text-sm">
                <span>Rate per kg</span>
                <span className="font-medium">{formatCurrency(quote.pricing.ratePerKg)} / kg</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Freight charge</span>
                <span className="font-medium">{formatCurrency(quote.pricing.freightCharge)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Refrigeration charge</span>
                <span className="font-medium">{formatCurrency(quote.pricing.refrigerationCharge)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Multi-stop charge</span>
                <span className="font-medium">{formatCurrency(quote.pricing.multiStopCharge)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-medium">{formatCurrency(quote.pricing.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>GST (18%)</span>
                <span className="font-medium">{formatCurrency(quote.pricing.gstAmount)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="font-semibold text-gray-900">Final amount</span>
                <span className="text-2xl font-bold text-secondary">{formatCurrency(quote.pricing.finalAmount)}</span>
              </div>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              Quote ID: {quote.quoteId} &middot; Expires: {new Date(quote.expiresAt).toLocaleString('en-IN')}
            </p>

            <button
              onClick={handleBook}
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition mt-6"
            >
              Proceed to book truck
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default CheckPricing