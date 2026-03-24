import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiShoppingCart, FiUser, FiMenu, FiX, FiMapPin } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { totalItems, toggleCart } = useCart()
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <nav className="bg-dominos-dark sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-dominos-red rounded-full flex items-center justify-center">
              <span className="text-white font-black text-lg">D</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-black text-xl tracking-tight">DOMINO'S</span>
              <span className="text-dominos-red text-xs block -mt-1 font-semibold tracking-widest">PIZZA</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/menu" className="text-gray-300 hover:text-white font-semibold transition-colors">
              Menu
            </Link>
            <Link to="/menu?category=pizza" className="text-gray-300 hover:text-white font-semibold transition-colors">
              Build Your Own
            </Link>
            <Link to="/menu" className="text-gray-300 hover:text-white font-semibold transition-colors">
              Deals
            </Link>
          </div>

          {/* Order type + actions */}
          <div className="flex items-center gap-3">
            {/* Store locator */}
            <button className="hidden sm:flex items-center gap-1 text-gray-300 hover:text-white transition-colors text-sm">
              <FiMapPin size={16} />
              <span className="hidden lg:inline">Find a Store</span>
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
              >
                <FiUser size={20} />
                {isAuthenticated && (
                  <span className="hidden sm:block text-sm font-medium">
                    {user?.name?.split(' ')[0]}
                  </span>
                )}
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 z-50 animate-fade-in">
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        My Account
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Order History
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-dominos-red hover:bg-gray-50"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-semibold"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/signup"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-dominos-red hover:bg-gray-50 font-semibold"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart button */}
            <button
              onClick={toggleCart}
              className="relative flex items-center gap-2 bg-dominos-red hover:bg-red-700 text-white px-4 py-2 rounded-full font-bold transition-all duration-200 hover:scale-105"
            >
              <FiShoppingCart size={18} />
              <span className="hidden sm:block text-sm">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-dominos-dark text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-gray-300 hover:text-white p-2"
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dominos-dark border-t border-white/10 animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-3">
            <Link
              to="/menu"
              onClick={() => setMobileOpen(false)}
              className="text-gray-300 hover:text-white font-semibold py-2 border-b border-white/10"
            >
              Menu
            </Link>
            <Link
              to="/pizza-builder"
              onClick={() => setMobileOpen(false)}
              className="text-gray-300 hover:text-white font-semibold py-2 border-b border-white/10"
            >
              Build Your Own Pizza
            </Link>
            <Link
              to="/menu"
              onClick={() => setMobileOpen(false)}
              className="text-gray-300 hover:text-white font-semibold py-2 border-b border-white/10"
            >
              Deals
            </Link>
            {!isAuthenticated ? (
              <div className="flex gap-3 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-full"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center bg-dominos-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full"
                >
                  Sign Up
                </Link>
              </div>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-full"
                >
                  My Account
                </Link>
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false) }}
                  className="flex-1 text-center bg-dominos-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Click outside to close user menu */}
      {userMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserMenuOpen(false)}
        />
      )}
    </nav>
  )
}
