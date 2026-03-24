import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMapPin, FiShoppingBag, FiLogOut, FiEdit2, FiPlus, FiTrash2, FiCheck } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

const TABS = [
  { id: 'profile', label: 'Profile', icon: FiUser },
  { id: 'addresses', label: 'Addresses', icon: FiMapPin },
  { id: 'orders', label: 'Order History', icon: FiShoppingBag },
]

export default function Profile() {
  const { user, isAuthenticated, logout, updateProfile, addAddress, removeAddress } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [addingAddress, setAddingAddress] = useState(false)
  const [newAddress, setNewAddress] = useState({ label: 'Home', street: '', city: '', state: 'NY', zip: '' })
  const [saved, setSaved] = useState(false)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dominos-gray flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">👤</div>
          <h2 className="text-2xl font-black text-gray-800">Please Sign In</h2>
          <p className="text-gray-500 mt-2 mb-6">You need an account to view your profile</p>
          <div className="flex gap-3 justify-center">
            <Link to="/login" className="btn-primary px-8">Sign In</Link>
            <Link to="/signup" className="btn-outline px-8">Sign Up</Link>
          </div>
        </div>
      </div>
    )
  }

  const handleSaveProfile = () => {
    updateProfile(editForm)
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleAddAddress = () => {
    if (!newAddress.street || !newAddress.city || !newAddress.zip) return
    addAddress(newAddress)
    setNewAddress({ label: 'Home', street: '', city: '', state: 'NY', zip: '' })
    setAddingAddress(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-dominos-gray">
      {/* Header */}
      <div className="bg-dominos-dark text-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-dominos-red rounded-full flex items-center justify-center text-2xl font-black text-white">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <h1 className="text-2xl font-black">{user?.name}</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Sidebar tabs */}
          <div className="sm:w-48 flex flex-row sm:flex-col gap-2">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all flex-1 sm:flex-none ${
                  tab === t.id
                    ? 'bg-dominos-red text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <t.icon size={16} />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm text-dominos-red hover:bg-red-50 border border-red-200 transition-colors"
            >
              <FiLogOut size={16} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1">

            {/* PROFILE TAB */}
            {tab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-black text-xl">Personal Info</h2>
                  <button
                    onClick={() => editing ? handleSaveProfile() : setEditing(true)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                      editing
                        ? 'bg-green-500 hover:bg-green-600 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    {editing ? <><FiCheck size={14} /> Save</> : <><FiEdit2 size={14} /> Edit</>}
                  </button>
                </div>

                {saved && (
                  <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-2 mb-4 flex items-center gap-2">
                    <FiCheck size={14} /> Profile updated successfully!
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                    {editing ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">{user?.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email</label>
                    <p className="text-gray-900 font-semibold">{user?.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Email cannot be changed</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Phone Number</label>
                    {editing ? (
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={e => setEditForm(f => ({ ...f, phone: e.target.value }))}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                      />
                    ) : (
                      <p className="text-gray-900 font-semibold">{user?.phone || 'Not added yet'}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ADDRESSES TAB */}
            {tab === 'addresses' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-black text-xl">Saved Addresses</h2>
                    <button
                      onClick={() => setAddingAddress(!addingAddress)}
                      className="flex items-center gap-1 text-sm font-bold text-dominos-red hover:text-red-700"
                    >
                      <FiPlus size={16} /> Add Address
                    </button>
                  </div>

                  {addingAddress && (
                    <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-3">
                      <h3 className="font-bold text-sm text-gray-700">New Address</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-gray-500 mb-1 block">Label</label>
                          <select
                            value={newAddress.label}
                            onChange={e => setNewAddress(a => ({ ...a, label: e.target.value }))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red bg-white"
                          >
                            {['Home', 'Work', 'Other'].map(l => <option key={l}>{l}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 mb-1 block">Street *</label>
                          <input
                            type="text"
                            placeholder="123 Main St"
                            value={newAddress.street}
                            onChange={e => setNewAddress(a => ({ ...a, street: e.target.value }))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 mb-1 block">City *</label>
                          <input
                            type="text"
                            placeholder="New York"
                            value={newAddress.city}
                            onChange={e => setNewAddress(a => ({ ...a, city: e.target.value }))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 mb-1 block">ZIP *</label>
                          <input
                            type="text"
                            placeholder="10001"
                            value={newAddress.zip}
                            onChange={e => setNewAddress(a => ({ ...a, zip: e.target.value.slice(0, 5) }))}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={handleAddAddress} className="btn-primary text-sm px-5 py-2">Save Address</button>
                        <button onClick={() => setAddingAddress(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">Cancel</button>
                      </div>
                    </div>
                  )}

                  {user?.addresses?.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FiMapPin className="mx-auto mb-2 text-gray-300" size={36} />
                      <p>No saved addresses yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {user.addresses.map(addr => (
                        <div key={addr.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-start gap-3">
                            <span className="text-lg">📍</span>
                            <div>
                              <p className="font-bold text-gray-900 text-sm">{addr.label}</p>
                              <p className="text-gray-600 text-sm">{addr.street}</p>
                              <p className="text-gray-500 text-xs">{addr.city}, {addr.state} {addr.zip}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeAddress(addr.id)}
                            className="text-gray-400 hover:text-dominos-red transition-colors"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ORDER HISTORY TAB */}
            {tab === 'orders' && (
              <div className="space-y-4">
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="font-black text-xl mb-4">Order History</h2>
                  {(!user?.orderHistory || user.orderHistory.length === 0) ? (
                    <div className="text-center py-10">
                      <FiShoppingBag className="mx-auto mb-3 text-gray-300" size={40} />
                      <p className="text-gray-500 font-semibold">No orders yet</p>
                      <Link to="/menu" className="mt-4 btn-primary text-sm inline-block px-6">Order Now</Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {user.orderHistory.map(order => (
                        <div key={order.id} className="border border-gray-200 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-bold text-gray-900">{order.id}</p>
                              <p className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                            <div className="text-right">
                              <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                                {order.status}
                              </span>
                              <p className="font-black text-dominos-dark mt-1">${order.total.toFixed(2)}</p>
                            </div>
                          </div>
                          <div className="space-y-0.5">
                            {order.items.map((item, i) => (
                              <p key={i} className="text-sm text-gray-600">{item}</p>
                            ))}
                          </div>
                          <div className="flex gap-2 mt-3">
                            <button className="text-xs font-bold text-dominos-red hover:text-red-700 transition-colors">
                              Reorder
                            </button>
                            <span className="text-gray-300">|</span>
                            <Link to="/order-tracking" className="text-xs font-bold text-dominos-blue hover:text-blue-700 transition-colors">
                              Track Order
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
