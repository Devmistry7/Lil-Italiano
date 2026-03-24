import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { FiHome, FiPhone } from 'react-icons/fi'
import OrderTracker from '../components/OrderTracker'

const ORDER_NUMBER = `ORD-${Math.floor(100000 + Math.random() * 900000)}`

export default function OrderTracking() {
  const location = useLocation()
  const { orderType = 'delivery', estimatedTime = 35 } = location.state || {}
  const [currentStep, setCurrentStep] = useState(0)
  const [timeLeft, setTimeLeft] = useState(estimatedTime * 60) // seconds

  // Auto-advance steps
  useEffect(() => {
    if (currentStep >= 5) return
    const delays = [0, 4000, 8000, 13000, 18000, 24000]
    const timers = delays.map((delay, idx) =>
      setTimeout(() => setCurrentStep(idx), delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const estimatedMinutes = Math.ceil(timeLeft / 60)

  return (
    <div className="min-h-screen bg-dominos-gray">
      {/* Header */}
      <div className="bg-dominos-dark text-white py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-3">🎉</div>
          <h1 className="text-3xl font-black">Order Confirmed!</h1>
          <p className="text-gray-400 mt-2">Order #{ORDER_NUMBER}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* ETA card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
          {currentStep < 5 ? (
            <>
              <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider">
                Estimated {orderType === 'delivery' ? 'Delivery' : 'Pickup'} Time
              </p>
              <p className="text-5xl font-black text-dominos-red mt-2">
                {estimatedMinutes > 0 ? `~${estimatedMinutes} min` : 'Almost there!'}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Timer: {formatTime(timeLeft)} remaining
              </p>
            </>
          ) : (
            <>
              <p className="text-5xl mb-3">🍕</p>
              <p className="text-2xl font-black text-green-600">
                {orderType === 'delivery' ? 'Order Delivered!' : 'Ready for Pickup!'}
              </p>
              <p className="text-gray-500 mt-1">Enjoy your meal!</p>
            </>
          )}
        </div>

        {/* Tracker */}
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
          <h2 className="font-black text-gray-900 text-lg mb-8">Order Status</h2>
          <OrderTracker currentStep={currentStep} orderType={orderType} />
        </div>

        {/* Order details */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-black text-gray-900 mb-4">Order Details</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Order Number</span>
              <span className="font-bold text-dominos-dark">{ORDER_NUMBER}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Order Type</span>
              <span className="font-bold capitalize">{orderType}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">Status</span>
              <span className={`font-bold ${currentStep === 5 ? 'text-green-600' : 'text-dominos-red'}`}>
                {currentStep === 5
                  ? orderType === 'delivery' ? 'Delivered' : 'Ready for Pickup'
                  : ['Order Placed', 'Preparing', 'Baking', 'Quality Check', 'Out for Delivery'][currentStep]
                }
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Placed at</span>
              <span className="font-bold">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        </div>

        {/* Step details */}
        <div className="bg-dominos-red/5 border border-dominos-red/20 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl mt-0.5">
              {['📋', '👨‍🍳', '🔥', '✅', '🛵', '🎉'][currentStep]}
            </span>
            <div>
              <p className="font-black text-dominos-red">
                {['Order Received', 'Preparing Your Order', 'Baking in Progress', 'Quality Check', 'On the Way!', 'Delivered!'][currentStep]}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {[
                  'We\'ve received your order and it\'s being processed.',
                  'Our skilled chefs are handcrafting your pizza with fresh ingredients.',
                  'Your pizza is in our 500°F oven — it\'ll be perfect in minutes!',
                  'Our quality team is ensuring everything meets our high standards.',
                  orderType === 'delivery'
                    ? 'Your order is with our delivery driver and heading your way!'
                    : 'Your order is ready! Head to the store to pick it up.',
                  orderType === 'delivery'
                    ? 'Your order has been delivered. Bon appétit!'
                    : 'Your order is ready for pickup at the store!',
                ][currentStep]}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 btn-outline py-3"
          >
            <FiHome size={18} /> Back to Home
          </Link>
          <button className="flex-1 flex items-center justify-center gap-2 bg-dominos-blue hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-colors">
            <FiPhone size={18} /> Contact Store
          </button>
        </div>

        {/* Reorder button */}
        <div className="text-center">
          <Link
            to="/menu"
            className="text-dominos-red hover:text-red-700 font-semibold text-sm transition-colors"
          >
            Order Again →
          </Link>
        </div>
      </div>
    </div>
  )
}
