import { Link } from 'react-router-dom'
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-dominos-dark text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-dominos-red rounded-full flex items-center justify-center">
                <span className="text-white font-black text-lg">D</span>
              </div>
              <div>
                <span className="text-white font-black text-xl tracking-tight">DOMINO'S</span>
                <span className="text-dominos-red text-xs block -mt-1 font-semibold tracking-widest">PIZZA</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              America's #1 pizza delivery company. Fresh ingredients, hot delivery, guaranteed satisfaction.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><FiFacebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><FiTwitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><FiInstagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><FiYoutube size={20} /></a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Our Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu?category=pizza" className="hover:text-white transition-colors">Pizza</Link></li>
              <li><Link to="/menu?category=chicken" className="hover:text-white transition-colors">Chicken & Sides</Link></li>
              <li><Link to="/menu?category=pasta" className="hover:text-white transition-colors">Pasta</Link></li>
              <li><Link to="/menu?category=sandwiches" className="hover:text-white transition-colors">Sandwiches</Link></li>
              <li><Link to="/menu?category=desserts" className="hover:text-white transition-colors">Desserts</Link></li>
              <li><Link to="/menu?category=drinks" className="hover:text-white transition-colors">Drinks</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link to="/signup" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">My Orders</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">Saved Addresses</Link></li>
              <li><Link to="/order-tracking" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Domino's</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nutrition Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Allergen Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Domino's IP Holder LLC. This is a demo clone for educational purposes.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
