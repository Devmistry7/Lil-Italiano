import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiX, FiPlus, FiMinus, FiTrash2, FiTag, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

export default function CartSidebar() {
  const {
    isOpen, closeCart, items, removeItem, updateQty,
    subtotal, deliveryFee, tax, discountAmount, total,
    orderType, setOrderType, coupon, couponError,
    applyCoupon, removeCoupon,
  } = useCart()

  const [couponInput, setCouponInput] = useState('')

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim())
      setCouponInput('')
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-40 cart-overlay"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl cart-drawer">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-dominos-dark text-white">
          <div className="flex items-center gap-2">
            <FiShoppingBag size={20} />
            <h2 className="font-black text-lg">Your Order</h2>
          </div>
          <button onClick={closeCart} className="hover:text-gray-300 transition-colors p-1">
            <FiX size={22} />
          </button>
        </div>

        {/* Order type toggle */}
        <div className="flex gap-1 p-3 bg-gray-100">
          <button
            onClick={() => setOrderType('delivery')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              orderType === 'delivery'
                ? 'bg-dominos-red text-white shadow'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Delivery
          </button>
          <button
            onClick={() => setOrderType('carryout')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              orderType === 'carryout'
                ? 'bg-dominos-red text-white shadow'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            Carryout
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="text-6xl mb-4">🍕</div>
              <p className="text-gray-500 font-semibold text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-1">Add some delicious items to get started!</p>
              <button
                onClick={closeCart}
                className="mt-6 btn-primary text-sm"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.cartId} className="bg-gray-50 rounded-xl p-3 flex gap-3">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-gray-900 truncate">{item.name}</p>
                    {item.size && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.size}{item.crust ? ` • ${item.crust}` : ''}
                      </p>
                    )}
                    {item.toppings && item.toppings.length > 0 && (
                      <p className="text-xs text-gray-400 mt-0.5 truncate">
                        {item.toppings.join(', ')}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.cartId, item.qty - 1)}
                          className="w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 text-gray-600"
                        >
                          <FiMinus size={12} />
                        </button>
                        <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.cartId, item.qty + 1)}
                          className="w-6 h-6 bg-dominos-red text-white rounded-full flex items-center justify-center hover:bg-red-700"
                        >
                          <FiPlus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-dominos-dark">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeItem(item.cartId)}
                          className="text-gray-400 hover:text-dominos-red transition-colors"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 p-4 space-y-3">
            {/* Coupon */}
            {coupon ? (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <div className="flex items-center gap-2 text-green-700">
                  <FiTag size={14} />
                  <span className="text-sm font-semibold">{coupon.code} — {coupon.label}</span>
                </div>
                <button onClick={removeCoupon} className="text-green-600 hover:text-green-800">
                  <FiX size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                  placeholder="Promo code"
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                />
                <button
                  type="submit"
                  className="bg-dominos-blue hover:bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            {couponError && <p className="text-red-500 text-xs">{couponError}</p>}

            {/* Price breakdown */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              {orderType === 'delivery' && (
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-900 font-black text-base border-t pt-2">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* CTA */}
            <Link
              to="/checkout"
              onClick={closeCart}
              className="block w-full text-center btn-primary py-3"
            >
              Checkout — ${total.toFixed(2)}
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className="block w-full text-center text-dominos-blue hover:text-blue-800 text-sm font-semibold transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
