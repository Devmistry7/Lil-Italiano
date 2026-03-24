import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiPlus, FiCheck } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

export default function MenuItemCard({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      cartId: `${item.id}-${Date.now()}`,
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease'
  }
  const handleMouseMove = (e) => {
    const el = e.currentTarget
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = e.clientX - left
    const y = e.clientY - top
    const rx = ((y - height / 2) / (height / 2)) * -8
    const ry = ((x - width / 2) / (width / 2)) * 8
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px) scale(1.02)`
  }
  const handleMouseLeave = (e) => {
    const el = e.currentTarget
    el.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease'
    el.style.transform = ''
  }

  return (
    <div
      className="card group overflow-hidden flex flex-col"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100 h-48">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={e => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image' }}
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {item.isBestseller && (
            <span className="bg-dominos-red text-white text-xs font-bold px-2 py-0.5 rounded-full">
              Bestseller
            </span>
          )}
          {item.isVeg ? (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              Veg
            </span>
          ) : (
            <span className="bg-red-900 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              Non-Veg
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-900 text-base leading-tight">{item.name}</h3>
        <p className="text-gray-500 text-sm mt-1 flex-1 leading-relaxed line-clamp-2">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <span className="font-black text-dominos-dark text-lg">${item.price.toFixed(2)}</span>
          <div className="flex gap-2">
            {item.isCustomizable && (
              <Link
                to={`/pizza-builder?item=${item.id}`}
                className="text-dominos-blue hover:text-blue-700 text-xs font-semibold border border-dominos-blue hover:border-blue-700 px-3 py-1.5 rounded-full transition-colors"
              >
                Customize
              </Link>
            )}
            <button
              onClick={handleAdd}
              className={`flex items-center gap-1 text-sm font-bold px-3 py-1.5 rounded-full transition-all duration-200 ${
                added
                  ? 'bg-green-500 text-white scale-95'
                  : 'bg-dominos-red hover:bg-red-700 text-white hover:scale-105'
              }`}
            >
              {added ? <FiCheck size={14} /> : <FiPlus size={14} />}
              {added ? 'Added!' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
