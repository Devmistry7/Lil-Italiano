import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiMapPin, FiCreditCard, FiCheck, FiLock } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const stores = [
  { id: 1, name: 'Delhi - Connaught Place', address: 'CP House, Connaught Place, New Delhi, Delhi 110001', distance: '0.5 km' },
  { id: 2, name: 'Mumbai - Bandra', address: 'Bandra East, Mumbai, Maharashtra 400051', distance: '1.2 km' },
  { id: 3, name: 'Bangalore - Indiranagar', address: 'Indiranagar, Bangalore, Karnataka 560038', distance: '2.8 km' },
]

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, deliveryFee, tax, discountAmount, total, orderType, clearCart } = useCart()
  const { isAuthenticated, user } = useAuth()

  const [address, setAddress] = useState({
    street: user?.addresses?.[0]?.street || '',
    apt: '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || 'Delhi',
    pincode: user?.addresses?.[0]?.pincode || '',
  })
  const [selectedStore, setSelectedStore] = useState(stores[0].id)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (orderType === 'delivery') {
      if (!address.street) errs.street = 'Street address is required'
      if (!address.city) errs.city = 'City is required'
      if (!address.pincode) errs.pincode = 'Pincode is required'
    }
    if (paymentMethod === 'card') {
      if (!card.number || card.number.replace(/\s/g, '').length < 16) errs.cardNumber = 'Valid card number required'
      if (!card.name) errs.cardName = 'Name on card is required'
      if (!card.expiry) errs.expiry = 'Expiry date is required'
      if (!card.cvv || card.cvv.length < 3) errs.cvv = 'Valid CVV required'
    }
    return errs
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    clearCart()
    navigate('/order-tracking', { state: { orderType, estimatedTime: orderType === 'delivery' ? 35 : 20 } })
  }

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`
    return digits
  }

  if (items.length === 0) {
    navigate('/menu')
    return null
  }

  return (
    <div className="min-h-screen bg-dominos-gray">
      <div className="bg-dominos-dark text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-black flex items-center gap-2">
            <FiLock size={24} /> Secure Checkout
          </h1>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Delivery/Payment */}
            <div className="lg:col-span-2 space-y-6">

              {/* Delivery/Carryout section */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-black text-xl mb-5 flex items-center gap-2">
                  <FiMapPin className="text-dominos-red" />
                  {orderType === 'delivery' ? 'Delivery Address' : 'Pickup Store'}
                </h2>

                {orderType === 'delivery' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Street Address *</label>
                      <input
                        type="text"
                        value={address.street}
                        onChange={e => setAddress(a => ({ ...a, street: e.target.value }))}
                        placeholder="123 Main Street"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red ${errors.street ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Apt / Suite</label>
                      <input
                        type="text"
                        value={address.apt}
                        onChange={e => setAddress(a => ({ ...a, apt: e.target.value }))}
                        placeholder="Apt 4B"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">City *</label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={e => setAddress(a => ({ ...a, city: e.target.value }))}
                        placeholder="New York"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red ${errors.city ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">State/Territory</label>
                      <select
                        value={address.state}
                        onChange={e => setAddress(a => ({ ...a, state: e.target.value }))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red bg-white"
                      >
                        {['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'].map(s => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Pincode *</label>
                      <input
                        type="text"
                        value={address.pincode}
                        onChange={e => setAddress(a => ({ ...a, pincode: e.target.value.slice(0, 6) }))}
                        placeholder="110001"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red ${errors.pincode ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Delivery Instructions</label>
                      <input
                        type="text"
                        placeholder="Leave at door, ring bell..."
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {stores.map(store => (
                      <button
                        key={store.id}
                        type="button"
                        onClick={() => setSelectedStore(store.id)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                          selectedStore === store.id
                            ? 'border-dominos-red bg-red-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-gray-900">{store.name}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{store.address}</p>
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-sm font-bold text-dominos-blue">{store.distance}</p>
                            {selectedStore === store.id && (
                              <div className="w-5 h-5 bg-dominos-red rounded-full flex items-center justify-center mt-1 ml-auto">
                                <FiCheck size={12} className="text-white" />
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Payment section */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-black text-xl mb-5 flex items-center gap-2">
                  <FiCreditCard className="text-dominos-red" />
                  Payment Method
                </h2>

                <div className="flex gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all border-2 ${
                      paymentMethod === 'card'
                        ? 'border-dominos-red bg-red-50 text-dominos-red'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    💳 Credit/Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all border-2 ${
                      paymentMethod === 'cash'
                        ? 'border-dominos-red bg-red-50 text-dominos-red'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    💵 Cash on {orderType === 'delivery' ? 'Delivery' : 'Pickup'}
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Card Number *</label>
                      <input
                        type="text"
                        value={card.number}
                        onChange={e => setCard(c => ({ ...c, number: formatCardNumber(e.target.value) }))}
                        placeholder="1234 5678 9012 3456"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red font-mono ${errors.cardNumber ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Name on Card *</label>
                      <input
                        type="text"
                        value={card.name}
                        onChange={e => setCard(c => ({ ...c, name: e.target.value }))}
                        placeholder="John Doe"
                        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red ${errors.cardName ? 'border-red-400' : 'border-gray-300'}`}
                      />
                      {errors.cardName && <p className="text-red-500 text-xs mt-1">{errors.cardName}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Expiry Date *</label>
                        <input
                          type="text"
                          value={card.expiry}
                          onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                          placeholder="MM/YY"
                          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red font-mono ${errors.expiry ? 'border-red-400' : 'border-gray-300'}`}
                        />
                        {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">CVV *</label>
                        <input
                          type="text"
                          value={card.cvv}
                          onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                          placeholder="123"
                          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red font-mono ${errors.cvv ? 'border-red-400' : 'border-gray-300'}`}
                        />
                        {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cash' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
                    <p className="font-semibold">💡 Pay with cash when your order arrives.</p>
                    <p className="mt-1 text-yellow-600">Please have exact change ready: <strong>₹{total.toFixed(0)}</strong></p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-24">
                <h3 className="font-black text-gray-900 text-lg mb-4">Order Summary</h3>

                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto scrollbar-thin">
                  {items.map(item => (
                    <div key={item.cartId} className="flex justify-between text-sm">
                      <span className="text-gray-700 flex-1 mr-2">
                        {item.qty}x {item.name}
                        {item.size ? ` (${item.size})` : ''}
                      </span>
                      <span className="font-semibold flex-shrink-0">₹{(item.price * item.qty).toFixed(0)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(0)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount</span>
                      <span>-₹{discountAmount.toFixed(0)}</span>
                    </div>
                  )}
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between font-black text-lg border-t pt-2">
                    <span>Total</span>
                    <span>₹{total.toFixed(0)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full btn-primary mt-5 py-4 text-base flex items-center justify-center gap-2 ${
                    loading ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <FiLock size={16} />
                      Place Order — ₹{total.toFixed(0)}
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                  <FiLock size={11} /> 256-bit SSL encrypted checkout
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
