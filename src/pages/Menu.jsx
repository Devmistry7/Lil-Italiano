import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { FiSearch, FiFilter } from 'react-icons/fi'
import { menuItems, categories } from '../data/menuData'
import MenuItemCard from '../components/MenuItemCard'

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [vegOnly, setVegOnly] = useState(false)

  const activeCategory = searchParams.get('category') || 'pizza'

  const setCategory = (cat) => {
    setSearchParams({ category: cat })
    setSearch('')
  }

  const filtered = menuItems.filter(item => {
    const matchCat = activeCategory ? item.category === activeCategory : true
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    const matchVeg = vegOnly ? item.isVeg : true
    return matchCat && matchSearch && matchVeg
  })

  return (
    <div className="min-h-screen bg-dominos-gray">
      {/* Header */}
      <div className="bg-dominos-dark text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl font-black">Our Menu</h1>
          <p className="text-gray-400 mt-2">Fresh ingredients, made to order</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search + filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search menu items..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-dominos-red shadow-sm"
            />
          </div>
          <button
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm border-2 transition-all ${
              vegOnly
                ? 'bg-green-500 border-green-500 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:border-green-500'
            }`}
          >
            <FiFilter size={15} />
            Veg Only
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-dominos-red text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Pizza builder CTA (only shown in pizza tab) */}
        {activeCategory === 'pizza' && (
          <div className="bg-gradient-to-r from-dominos-red to-red-700 text-white rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-black text-xl">Can't find what you want?</h3>
              <p className="text-red-100 mt-1 text-sm">Build your own custom pizza from scratch!</p>
            </div>
            <Link
              to="/pizza-builder"
              className="bg-white text-dominos-red font-black px-6 py-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              Build My Pizza →
            </Link>
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <h3 className="text-xl font-bold text-gray-700">No items found</h3>
            <p className="text-gray-500 mt-2">Try a different search or category</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-gray-500 mb-4">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map(item => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
