import { FiCheck } from 'react-icons/fi'

const steps = [
  { id: 0, label: 'Order Placed', icon: '📋', description: 'Your order is confirmed' },
  { id: 1, label: 'Preparing', icon: '👨‍🍳', description: 'Our chefs are on it!' },
  { id: 2, label: 'Baking', icon: '🔥', description: 'In the oven right now' },
  { id: 3, label: 'Quality Check', icon: '✅', description: 'Making sure it\'s perfect' },
  { id: 4, label: 'Out for Delivery', icon: '🛵', description: 'On the way to you!' },
  { id: 5, label: 'Delivered', icon: '🎉', description: 'Enjoy your meal!' },
]

export default function OrderTracker({ currentStep = 0, orderType = 'delivery' }) {
  const displaySteps = orderType === 'carryout'
    ? steps.map(s => s.id === 4 ? { ...s, label: 'Ready for Pickup', icon: '🏪', description: 'Come pick it up!' } : s)
    : steps

  return (
    <div className="w-full">
      {/* Steps */}
      <div className="relative flex items-start justify-between">
        {/* Progress line */}
        <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 mx-8">
          <div
            className="h-full bg-dominos-red transition-all duration-1000 ease-in-out"
            style={{ width: `${(currentStep / (displaySteps.length - 1)) * 100}%` }}
          />
        </div>

        {displaySteps.map((step) => {
          const isComplete = step.id < currentStep
          const isActive = step.id === currentStep
          const isPending = step.id > currentStep

          return (
            <div key={step.id} className="flex flex-col items-center gap-2 z-10 flex-1">
              {/* Circle */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-500 ${
                  isComplete
                    ? 'bg-green-500 shadow-lg shadow-green-200'
                    : isActive
                    ? 'bg-dominos-red shadow-lg shadow-red-200 tracker-active'
                    : 'bg-gray-200'
                }`}
              >
                {isComplete ? (
                  <FiCheck className="text-white" size={18} />
                ) : (
                  <span className={isPending ? 'grayscale opacity-50' : ''}>{step.icon}</span>
                )}
              </div>

              {/* Label */}
              <div className="text-center hidden sm:block">
                <p className={`text-xs font-bold leading-tight ${
                  isActive ? 'text-dominos-red' : isComplete ? 'text-green-600' : 'text-gray-400'
                }`}>
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Mobile active step label */}
      <div className="sm:hidden mt-4 text-center">
        <p className="font-bold text-dominos-red">{displaySteps[currentStep]?.label}</p>
        <p className="text-sm text-gray-500">{displaySteps[currentStep]?.description}</p>
      </div>
    </div>
  )
}
