import { useCart } from '../context/CartContext'

export default function DealCard({ deal }) {
  const { applyCoupon } = useCart()

  const handleClaim = () => {
    applyCoupon(deal.couponCode)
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
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${deal.bgColor} ${deal.textColor} shadow-lg hover:shadow-2xl flex-shrink-0 w-72 sm:w-80`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image overlay */}
      {deal.image && (
        <div className="absolute inset-0 opacity-20">
          <img src={deal.image} alt="" className="w-full h-full object-cover" />
        </div>
      )}

      <div className="relative p-6">
        {/* Badge */}
        <span className={`inline-block text-xs font-black px-3 py-1 rounded-full mb-3 ${deal.badgeColor}`}>
          {deal.badge}
        </span>

        <h3 className="font-black text-2xl leading-tight">{deal.title}</h3>
        <p className="font-bold text-lg mt-1 opacity-90">{deal.subtitle}</p>
        <p className="text-sm mt-2 opacity-75 leading-relaxed line-clamp-2">{deal.description}</p>

        <div className="flex items-center justify-between mt-5">
          <div>
            <p className="text-3xl font-black">{deal.priceLabel}</p>
            <p className="text-xs opacity-70 mt-0.5">Code: {deal.couponCode}</p>
          </div>
          <button
            onClick={handleClaim}
            className="bg-white text-gray-900 font-black text-sm px-5 py-2.5 rounded-full hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg"
          >
            Claim Deal
          </button>
        </div>
      </div>
    </div>
  )
}
