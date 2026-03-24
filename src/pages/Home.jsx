import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronLeft, FiChevronRight, FiMapPin, FiClock, FiStar } from 'react-icons/fi'
import { deals } from '../data/dealsData'
import { popularItems, categories } from '../data/menuData'
import DealCard from '../components/DealCard'
import MenuItemCard from '../components/MenuItemCard'
import Pizza3D from '../components/Pizza3D'

function HowToOrderStep({ number, icon, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-dominos-red/10 rounded-full flex items-center justify-center text-3xl mb-4">
        {icon}
      </div>
      <div className="w-8 h-8 bg-dominos-red rounded-full flex items-center justify-center text-white font-black text-sm mb-3 -mt-2">
        {number}
      </div>
      <h3 className="font-black text-gray-900 text-lg">{title}</h3>
      <p className="text-gray-500 text-sm mt-1 max-w-[200px]">{desc}</p>
    </div>
  )
}

export default function Home() {
  const dealsRef = useRef(null)

  const scrollDeals = (dir) => {
    if (dealsRef.current) {
      dealsRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen">
      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative bg-dominos-dark overflow-hidden min-h-[85vh] flex items-center">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600&q=80"
            alt="Pizza"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dominos-dark via-dominos-dark/80 to-dominos-dark/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-32 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 w-full">
            <div className="flex-1 max-w-2xl">
              <span className="inline-block bg-dominos-red text-white text-xs font-black px-4 py-2 rounded-full uppercase tracking-wider mb-6">
                🍕 Fresh • Hot • Fast
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
                Pizza <span className="text-dominos-red">Delivered</span> Fast
              </h1>
              <p className="text-gray-300 text-xl mt-6 leading-relaxed max-w-lg">
                Handmade pizzas crafted with fresh ingredients, delivered to your door in 30 minutes or less.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/menu" className="btn-primary text-lg px-8 py-4">
                  Order Now
                </Link>
                <Link to="/pizza-builder" className="btn-outline text-lg px-8 py-4">
                  Build Your Pizza
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                {[
                  { value: '30 min', label: 'Avg. Delivery' },
                  { value: '4.8★', label: 'Rating' },
                  { value: '50+', label: 'Menu Items' },
                ].map(stat => (
                  <div key={stat.label}>
                    <p className="text-white font-black text-2xl">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex flex-shrink-0 items-center justify-center">
              <Pizza3D />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400">
          <span className="text-xs">Scroll to explore</span>
          <div className="w-5 h-8 border-2 border-gray-500 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-gray-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── ORDER TYPE BANNER ────────────────────────────────── */}
      <section className="bg-dominos-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FiClock size={18} />
              <span className="font-semibold text-sm">Delivery in ~30 min</span>
            </div>
            <div className="flex items-center gap-2">
              <FiMapPin size={18} />
              <span className="font-semibold text-sm">Pickup available in-store</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <FiStar size={18} />
              <span className="font-semibold text-sm">4.8 stars · 10k+ reviews</span>
            </div>
          </div>
          <Link to="/menu" className="bg-white text-dominos-red font-black text-sm px-6 py-2 rounded-full hover:bg-gray-100 transition-colors">
            Order Now →
          </Link>
        </div>
      </section>

      {/* ── CATEGORY QUICK LINKS ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="section-title text-center">What Are You Craving?</h2>
        <p className="section-subtitle text-center">From classic pizzas to sweet desserts</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/menu?category=${cat.id}`}
              className="flex flex-col items-center gap-3 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 border border-gray-100"
            >
              <span className="text-4xl">{cat.icon}</span>
              <span className="text-xs sm:text-sm font-bold text-gray-700 text-center leading-tight">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── DEALS CAROUSEL ───────────────────────────────────── */}
      <section className="bg-dominos-gray py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title mb-0">Today's Deals</h2>
              <p className="text-gray-500 mt-1">Limited time offers — grab them while they last!</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollDeals(-1)}
                className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <FiChevronLeft />
              </button>
              <button
                onClick={() => scrollDeals(1)}
                className="w-10 h-10 bg-dominos-red rounded-full shadow flex items-center justify-center text-white hover:bg-red-700 transition-colors"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>

          <div
            ref={dealsRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
          >
            {deals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </div>
      </section>

      {/* ── POPULAR ITEMS ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title mb-0">Most Popular</h2>
            <p className="text-gray-500 mt-1">Our customers' all-time favorites</p>
          </div>
          <Link to="/menu" className="text-dominos-red hover:text-red-700 font-bold text-sm transition-colors">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularItems.map(item => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* ── PIZZA BUILDER CTA ─────────────────────────────────── */}
      <section className="bg-dominos-dark py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1400&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Build Your <span className="text-dominos-red">Perfect</span> Pizza
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Choose your size, crust, sauce, cheese, and toppings. Your pizza, your way.
          </p>
          <Link to="/pizza-builder" className="btn-primary text-lg px-10 py-4 inline-block">
            Start Building →
          </Link>
        </div>
      </section>

      {/* ── HOW TO ORDER ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="section-title text-center">How It Works</h2>
        <p className="section-subtitle text-center">Pizza in 4 easy steps</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <HowToOrderStep number="1" icon="🍕" title="Choose Your Pizza" desc="Pick from our menu or build your own from scratch" />
          <HowToOrderStep number="2" icon="🛒" title="Add to Cart" desc="Customize and add your items to the cart" />
          <HowToOrderStep number="3" icon="💳" title="Checkout" desc="Enter your address and payment details securely" />
          <HowToOrderStep number="4" icon="🚀" title="Fast Delivery" desc="Hot pizza delivered to your door in 30 minutes" />
        </div>
      </section>

      {/* ── STORE LOCATOR BANNER ──────────────────────────────── */}
      <section className="bg-dominos-blue text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black">Find Your Nearest Store</h3>
            <p className="text-blue-100 mt-1">Over 6,500 locations across the US</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Enter your address or ZIP code"
              className="flex-1 sm:w-72 px-4 py-3 rounded-full text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-dominos-blue font-black px-6 py-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0">
              Find
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
