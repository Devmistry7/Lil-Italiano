import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const mockOrderHistory = [
  {
    id: 'ORD-001',
    date: '2024-11-15',
    items: ['Pepperoni Pizza (Large)', 'Buffalo Wings (8pc)', 'Coke (2L)'],
    total: 32.47,
    status: 'Delivered',
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: 'ORD-002',
    date: '2024-10-28',
    items: ['ExtravaganZZa Feast (Large)', 'Stuffed Cheesy Bread', 'Chocolate Lava Crunch Cake'],
    total: 28.96,
    status: 'Delivered',
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: 'ORD-003',
    date: '2024-09-10',
    items: ['Chicken Bacon Ranch Pizza (Medium)', 'Boneless Chicken (8pc)'],
    total: 22.98,
    status: 'Delivered',
    address: '456 Oak Ave, Brooklyn, NY 11201',
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dominos_user')
      if (saved) {
        const parsed = JSON.parse(saved)
        setUser(parsed)
        setIsAuthenticated(true)
      }
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }, [])

  const login = (email, password) => {
    // Mock auth — accept any credentials
    const userData = {
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      email,
      phone: '+1 (555) 123-4567',
      addresses: [
        { id: 1, label: 'Home', street: '123 Main St', city: 'New York', state: 'NY', zip: '10001' },
      ],
      orderHistory: mockOrderHistory,
    }
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('dominos_user', JSON.stringify(userData))
    return { success: true }
  }

  const signup = ({ name, email, phone, password }) => {
    const userData = {
      name,
      email,
      phone: phone || '+1 (555) 000-0000',
      addresses: [],
      orderHistory: [],
    }
    setUser(userData)
    setIsAuthenticated(true)
    localStorage.setItem('dominos_user', JSON.stringify(userData))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('dominos_user')
  }

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('dominos_user', JSON.stringify(updated))
  }

  const addAddress = (address) => {
    const newAddr = { ...address, id: Date.now() }
    const updated = { ...user, addresses: [...(user.addresses || []), newAddr] }
    setUser(updated)
    localStorage.setItem('dominos_user', JSON.stringify(updated))
  }

  const removeAddress = (id) => {
    const updated = { ...user, addresses: user.addresses.filter(a => a.id !== id) }
    setUser(updated)
    localStorage.setItem('dominos_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      signup,
      logout,
      updateProfile,
      addAddress,
      removeAddress,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
