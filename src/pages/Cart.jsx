import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiPlus, FiMinus, FiTrash2, FiTag, FiArrowLeft, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const {
    items, removeItem, updateQty,
    subtotal, deliveryFee, tax, discountAmount, total,
    orderType, setOrderType,
    coupon, couponError, applyCoupon, removeCoupon,
    clearCart,
  } = useCart()

  const [couponInput, setCouponInput] = useState('')

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim())
      setCouponInput('')
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-dominos-gray flex items-center justify-center">
        <div className="text-center py-20">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-black text-gray-800">Your cart is empty</h2>
          <p className="text-gray-500 mt-2 mb-8">Looks like you haven't added anything yet</p>
          <Link to="/menu" className="btn-primary text-lg px-8">
            Browse Menu
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dominos-gray">
      <div className="bg-dominos-dark text-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link to="/menu" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm mb-3">
            <FiArrowLeft size={16} /> Continue Shopping
          </Link>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <FiShoppingBag /> Your Order
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Order type toggle */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-6">
          <p className="text-sm font-bold text-gray-700 mb-3">Order Type</p>
          <div className="flex gap-3">
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                orderType === 'delivery'
                  ? 'bg-dominos-red text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🚗 Delivery
            </button>
            <button
              onClick={() => setOrderType('carryout')}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                orderType === 'carryout'
                  ? 'bg-dominos-red text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              🏪 Carryout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-black text-gray-900">
                {items.length} item{items.length !== 1 ? 's' : ''}
              </h2>
              <button
                onClick={clearCart}
                className="text-sm text-gray-500 hover:text-dominos-red transition-colors font-medium"
              >
                Clear All
              </button>
            </div>

            {items.map(item => (
              <div key={item.cartId} className="bg-white rounded-2xl shadow-sm p-5 flex gap-4">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-gray-900 text-lg leading-tight">{item.name}</h3>
                  {item.size && (
                    <p className="text-sm text-gray-500 mt-1">
                      {item.size}{item.crust ? ` • ${item.crust}` : ''}
                    </p>
                  )}
                  {item.sauce && (
                    <p className="text-xs text-gray-400 mt-0.5">Sauce: {item.sauce}</p>
                  )}
                  {item.toppings && item.toppings.length > 0 && (
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                      Toppings: {item.toppings.join(', ')}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQty(item.cartId, item.qty - 1)}
                        className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                      >
                        <FiMinus size={14} />
                      </button>
                      <span className="font-black text-lg w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.cartId, item.qty + 1)}
                        className="w-8 h-8 bg-dominos-red hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-colors"
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-black text-xl text-dominos-dark">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeItem(item.cartId)}
                        className="text-gray-400 hover:text-dominos-red transition-colors p-1"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Add more items */}
            <Link
              to="/menu"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl border-2 border-dashed border-gray-300 text-gray-500 hover:border-dominos-red hover:text-dominos-red transition-colors font-semibold"
            >
              <FiPlus size={18} /> Add More Items
            </Link>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-24">
              <h3 className="font-black text-gray-900 text-lg mb-5">Order Summary</h3>

              {/* Promo code */}
              {coupon ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <FiTag size={15} />
                    <div>
                      <p className="text-sm font-bold">{coupon.code}</p>
                      <p className="text-xs">{coupon.label} applied!</p>
                    </div>
                  </div>
                  <button onClick={removeCoupon} className="text-green-600 hover:text-red-500 text-sm font-semibold">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value)}
                    placeholder="Promo code"
                    className="flex-1 border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                  />
                  <button
                    type="submit"
                    className="bg-dominos-blue hover:bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-red-500 text-xs mb-4">{couponError}</p>}

              {/* Price breakdown */}
              <div className="space-y-2.5 text-sm">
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
                    <span>{deliveryFee > 0 ? `₹${deliveryFee.toFixed(0)}` : 'Free'}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Tax (8%)</span>
                  <span>₹{tax.toFixed(0)}</span>
                </div>
                <div className="flex justify-between font-black text-lg border-t pt-3">
                  <span>Total</span>
                  <span>₹{total.toFixed(0)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center btn-primary mt-5 py-4 text-base"
              >
                Proceed to Checkout
              </Link>

              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-gray-400">
                <span>🔒 Secure checkout</span>
                <span>📞 24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
