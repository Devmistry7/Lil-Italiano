import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiChevronRight, FiCheck, FiShoppingCart } from 'react-icons/fi'
import {
  pizzaSizes, pizzaCrusts, pizzaSauces, pizzaCheeses,
  cheeseAmounts, meatToppings, veggieToppings
} from '../data/menuData'
import { useCart } from '../context/CartContext'

const BASE_PRICE = 10.99

const STEPS = [
  { id: 0, label: 'Size', icon: '📏' },
  { id: 1, label: 'Crust', icon: '🔵' },
  { id: 2, label: 'Sauce', icon: '🍅' },
  { id: 3, label: 'Cheese', icon: '🧀' },
  { id: 4, label: 'Toppings', icon: '🥓' },
  { id: 5, label: 'Review', icon: '👁️' },
]

export default function PizzaBuilder() {
  const navigate = useNavigate()
  const { addItem } = useCart()

  const [step, setStep] = useState(0)
  const [size, setSize] = useState(pizzaSizes[2]) // Medium default
  const [crust, setCrust] = useState(pizzaCrusts[0])
  const [sauce, setSauce] = useState(pizzaSauces[0])
  const [cheese, setCheese] = useState(pizzaCheeses[0])
  const [cheeseAmount, setCheeseAmount] = useState(cheeseAmounts[1])
  const [toppings, setToppings] = useState([])

  const toggleTopping = (topping) => {
    setToppings(prev =>
      prev.find(t => t.id === topping.id)
        ? prev.filter(t => t.id !== topping.id)
        : [...prev, topping]
    )
  }

  const toppingPrice = toppings.reduce((sum, t) => sum + t.price, 0)
  const crustExtra = crust.priceModifier || 0
  const cheeseExtra = cheeseAmount.priceModifier || 0
  const totalPrice = BASE_PRICE + size.priceModifier + toppingPrice + crustExtra + cheeseExtra

  const handleAddToCart = () => {
    addItem({
      cartId: `custom-pizza-${Date.now()}`,
      id: 'custom-pizza',
      name: 'Custom Pizza',
      size: size.label,
      crust: crust.label,
      sauce: sauce.label,
      cheese: `${cheeseAmount.label} ${cheese.label}`,
      toppings: toppings.map(t => t.label),
      price: totalPrice,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',
      category: 'pizza',
    })
    navigate('/cart')
  }

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  const OptionCard = ({ selected, onClick, children, className = '' }) => (
    <button
      onClick={onClick}
      className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 w-full ${
        selected
          ? 'border-dominos-red bg-red-50'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
      } ${className}`}
    >
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-dominos-red rounded-full flex items-center justify-center">
          <FiCheck size={11} className="text-white" />
        </div>
      )}
      {children}
    </button>
  )

  return (
    <div className="min-h-screen bg-dominos-gray">
      {/* Header */}
      <div className="bg-dominos-dark text-white py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-black">Build Your Pizza</h1>
          <p className="text-gray-400 mt-1">Customize every detail, your way</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Step indicator */}
        <div className="flex items-center gap-1 mb-8 overflow-x-auto scrollbar-hide pb-2">
          {STEPS.map((s, idx) => (
            <div key={s.id} className="flex items-center">
              <button
                onClick={() => idx < step && setStep(idx)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  idx === step
                    ? 'bg-dominos-red text-white'
                    : idx < step
                    ? 'bg-green-500 text-white cursor-pointer hover:bg-green-600'
                    : 'bg-gray-200 text-gray-500 cursor-default'
                }`}
              >
                {idx < step ? <FiCheck size={11} /> : <span>{s.icon}</span>}
                {s.label}
              </button>
              {idx < STEPS.length - 1 && (
                <FiChevronRight className="text-gray-400 mx-1 flex-shrink-0" size={14} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">

              {/* STEP 0: Size */}
              {step === 0 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Choose Your Size</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {pizzaSizes.map(s => (
                      <OptionCard key={s.id} selected={size.id === s.id} onClick={() => setSize(s)}>
                        <div className="flex items-center gap-3">
                          <div className={`rounded-full bg-gray-100 flex items-center justify-center font-black text-sm flex-shrink-0 ${
                            s.id === 'personal' ? 'w-8 h-8' :
                            s.id === 'small' ? 'w-10 h-10' :
                            s.id === 'medium' ? 'w-12 h-12' :
                            s.id === 'large' ? 'w-14 h-14' : 'w-16 h-16'
                          }`}>🍕</div>
                          <div>
                            <p className="font-bold text-gray-900">{s.label} {s.inches}</p>
                            <p className="text-xs text-gray-500">{s.description}</p>
                            <p className="text-sm font-bold text-dominos-red mt-1">
                              {s.priceModifier === 0 ? 'Base price' : `+$${s.priceModifier.toFixed(2)}`}
                            </p>
                          </div>
                        </div>
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: Crust */}
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Choose Your Crust</h2>
                  <div className="grid grid-cols-1 gap-3">
                    {pizzaCrusts.map(c => (
                      <OptionCard key={c.id} selected={crust.id === c.id} onClick={() => setCrust(c)}>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-bold text-gray-900">{c.label}</p>
                            <p className="text-sm text-gray-500 mt-0.5">{c.description}</p>
                          </div>
                          {c.priceModifier && (
                            <span className="text-dominos-red font-bold text-sm ml-4 flex-shrink-0">
                              +${c.priceModifier.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Sauce */}
              {step === 2 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Choose Your Sauce</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {pizzaSauces.map(s => (
                      <OptionCard key={s.id} selected={sauce.id === s.id} onClick={() => setSauce(s)}>
                        <p className="font-bold text-gray-900">{s.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{s.description}</p>
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Cheese */}
              {step === 3 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Choose Your Cheese</h2>
                  <h3 className="font-semibold text-gray-700 mb-3">Cheese Type</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {pizzaCheeses.map(c => (
                      <OptionCard key={c.id} selected={cheese.id === c.id} onClick={() => setCheese(c)}>
                        <p className="font-bold text-gray-900 text-sm">{c.label}</p>
                      </OptionCard>
                    ))}
                  </div>
                  <h3 className="font-semibold text-gray-700 mb-3">Amount</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {cheeseAmounts.map(a => (
                      <OptionCard key={a.id} selected={cheeseAmount.id === a.id} onClick={() => setCheeseAmount(a)}>
                        <p className="font-bold text-gray-900 text-sm text-center">{a.label}</p>
                        {a.priceModifier && (
                          <p className="text-xs text-dominos-red text-center mt-1">+${a.priceModifier.toFixed(2)}</p>
                        )}
                      </OptionCard>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: Toppings */}
              {step === 4 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Choose Toppings</h2>
                  <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    🥩 Meats
                    <span className="text-xs text-gray-400 font-normal">(+$1.50 each)</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                    {meatToppings.map(t => (
                      <button
                        key={t.id}
                        onClick={() => toggleTopping(t)}
                        className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all ${
                          toppings.find(x => x.id === t.id)
                            ? 'border-dominos-red bg-red-50 text-dominos-red'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {toppings.find(x => x.id === t.id) ? '✓ ' : ''}{t.label}
                      </button>
                    ))}
                  </div>
                  <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    🥦 Veggies
                    <span className="text-xs text-gray-400 font-normal">(+$1.00 each)</span>
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {veggieToppings.map(t => (
                      <button
                        key={t.id}
                        onClick={() => toggleTopping(t)}
                        className={`p-2.5 rounded-xl border-2 text-xs font-bold transition-all ${
                          toppings.find(x => x.id === t.id)
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {toppings.find(x => x.id === t.id) ? '✓ ' : ''}{t.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: Review */}
              {step === 5 && (
                <div>
                  <h2 className="text-xl font-black mb-5">Review Your Pizza</h2>
                  <div className="space-y-3">
                    {[
                      { label: 'Size', value: `${size.label} (${size.inches})` },
                      { label: 'Crust', value: crust.label },
                      { label: 'Sauce', value: sauce.label },
                      { label: 'Cheese', value: `${cheeseAmount.label} ${cheese.label}` },
                      { label: 'Toppings', value: toppings.length > 0 ? toppings.map(t => t.label).join(', ') : 'None' },
                    ].map(row => (
                      <div key={row.label} className="flex gap-4 py-3 border-b border-gray-100">
                        <span className="text-gray-500 font-semibold w-20 flex-shrink-0">{row.label}</span>
                        <span className="text-gray-900 font-medium">{row.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                    <img
                      src="https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80"
                      alt="Your Custom Pizza"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
                <button
                  onClick={prev}
                  disabled={step === 0}
                  className="px-6 py-2.5 rounded-full font-bold text-sm border-2 border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  ← Back
                </button>
                {step < STEPS.length - 1 ? (
                  <button
                    onClick={next}
                    className="btn-primary text-sm px-8"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="btn-primary text-sm px-8 flex items-center gap-2"
                  >
                    <FiShoppingCart size={15} />
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Price summary sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-24">
              <h3 className="font-black text-gray-900 mb-4">Your Pizza</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Base price</span>
                  <span>${BASE_PRICE.toFixed(2)}</span>
                </div>
                {size.priceModifier > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Size ({size.label})</span>
                    <span>+${size.priceModifier.toFixed(2)}</span>
                  </div>
                )}
                {crustExtra > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Stuffed Crust</span>
                    <span>+${crustExtra.toFixed(2)}</span>
                  </div>
                )}
                {cheeseExtra > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Extra Cheese</span>
                    <span>+${cheeseExtra.toFixed(2)}</span>
                  </div>
                )}
                {toppings.length > 0 && (
                  <div className="flex justify-between text-gray-600">
                    <span>Toppings ({toppings.length})</span>
                    <span>+${toppingPrice.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="border-t mt-3 pt-3 flex justify-between font-black text-lg">
                <span>Total</span>
                <span className="text-dominos-red">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="mt-4 space-y-2 text-xs text-gray-500">
                <div className="flex gap-2">
                  <span className="font-semibold text-gray-700 w-16">Size:</span>
                  <span>{size.label} {size.inches}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-gray-700 w-16">Crust:</span>
                  <span>{crust.label}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-gray-700 w-16">Sauce:</span>
                  <span>{sauce.label}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-gray-700 w-16">Cheese:</span>
                  <span>{cheeseAmount.label} {cheese.label}</span>
                </div>
                {toppings.length > 0 && (
                  <div className="flex gap-2">
                    <span className="font-semibold text-gray-700 w-16">Tops:</span>
                    <span className="leading-relaxed">{toppings.map(t => t.label).join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
