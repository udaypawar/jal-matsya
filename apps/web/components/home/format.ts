/** Shared formatting helpers, safe to use from server and client components. */

export function formatPrice(value: number) {
  // Fixed grouping (not toLocaleString) so server and client render identically.
  const s = String(Math.round(value))
  const last3 = s.slice(-3)
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")
  return `₹${rest ? `${rest},${last3}` : last3}`
}
