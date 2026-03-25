/**
 * Currency formatting utility for Indian Rupees
 */

// Conversion factor: 1 USD ≈ 83 INR (approximate)
const USD_TO_INR = 83

/**
 * Convert USD amount to INR
 * @param {number} usdAmount - Amount in USD
 * @returns {number} Amount in INR
 */
export const convertToINR = (usdAmount) => {
  return Math.round(usdAmount * USD_TO_INR)
}

/**
 * Format amount as Indian Rupees
 * @param {number} amount - Amount in INR
 * @returns {string} Formatted rupee string (e.g., "₹99")
 */
export const formatINR = (amount) => {
  return `₹${Math.round(amount)}`
}

/**
 * Format price from USD to INR with rupee symbol
 * @param {number} usdPrice - Price in USD
 * @returns {string} Formatted price string (e.g., "₹1,077")
 */
export const formatPriceINR = (usdPrice) => {
  const inrAmount = convertToINR(usdPrice)
  return `₹${inrAmount.toLocaleString('en-IN')}`
}

/**
 * Get INR price from USD (useful for direct assignment)
 * @param {number} usdPrice - Price in USD
 * @returns {number} Price in INR
 */
export const getPriceINR = (usdPrice) => {
  return convertToINR(usdPrice)
}
