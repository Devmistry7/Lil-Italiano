import { createContext, useContext, useReducer, useEffect } from 'react'
import { coupons } from '../data/dealsData'

const CartContext = createContext(null)

const initialState = {
  items: [],
  orderType: 'delivery',
  coupon: null,
  isOpen: false,
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.findIndex(i => i.cartId === action.item.cartId)
      if (existing >= 0) {
        const updated = [...state.items]
        updated[existing] = { ...updated[existing], qty: updated[existing].qty + 1 }
        return { ...state, items: updated }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.cartId !== action.cartId) }
    case 'UPDATE_QTY': {
      if (action.qty <= 0) {
        return { ...state, items: state.items.filter(i => i.cartId !== action.cartId) }
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.cartId === action.cartId ? { ...i, qty: action.qty } : i
        ),
      }
    }
    case 'APPLY_COUPON': {
      const coupon = coupons[action.code.toUpperCase()]
      if (!coupon) return { ...state, couponError: 'Invalid coupon code' }
      return { ...state, coupon: { code: action.code.toUpperCase(), ...coupon }, couponError: null }
    }
    case 'REMOVE_COUPON':
      return { ...state, coupon: null, couponError: null }
    case 'SET_ORDER_TYPE':
      return { ...state, orderType: action.orderType }
    case 'CLEAR_CART':
      return { ...initialState }
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen }
    case 'OPEN_CART':
      return { ...state, isOpen: true }
    case 'CLOSE_CART':
      return { ...state, isOpen: false }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('dominos_cart')
      return saved ? { ...init, ...JSON.parse(saved), isOpen: false } : init
    } catch {
      return init
    }
  })

  useEffect(() => {
    const { isOpen, couponError, ...toSave } = state
    localStorage.setItem('dominos_cart', JSON.stringify(toSave))
  }, [state])

  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const deliveryFee = state.orderType === 'delivery' ? (subtotal > 0 ? 3.99 : 0) : 0
  const taxRate = 0.08
  let discountAmount = 0
  if (state.coupon) {
    discountAmount = state.coupon.type === 'percent'
      ? subtotal * state.coupon.discount
      : Math.min(state.coupon.discount, subtotal)
  }
  const tax = (subtotal - discountAmount) * taxRate
  const total = subtotal - discountAmount + deliveryFee + tax

  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', item })
    dispatch({ type: 'OPEN_CART' })
  }
  const removeItem = (cartId) => dispatch({ type: 'REMOVE_ITEM', cartId })
  const updateQty = (cartId, qty) => dispatch({ type: 'UPDATE_QTY', cartId, qty })
  const applyCoupon = (code) => dispatch({ type: 'APPLY_COUPON', code })
  const removeCoupon = () => dispatch({ type: 'REMOVE_COUPON' })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })
  const setOrderType = (orderType) => dispatch({ type: 'SET_ORDER_TYPE', orderType })
  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' })
  const openCart = () => dispatch({ type: 'OPEN_CART' })
  const closeCart = () => dispatch({ type: 'CLOSE_CART' })

  const totalItems = state.items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <CartContext.Provider value={{
      ...state,
      subtotal,
      deliveryFee,
      tax,
      discountAmount,
      total,
      totalItems,
      addItem,
      removeItem,
      updateQty,
      applyCoupon,
      removeCoupon,
      clearCart,
      setOrderType,
      toggleCart,
      openCart,
      closeCart,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
