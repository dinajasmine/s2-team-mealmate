import { useMemo } from 'react'
import { CartContext } from './cart-context.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

function CartProvider({ children }) {

  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  // Calculate total quantity of items
  const count = cart.reduce((sum, line) => sum + line.qty, 0)

  // Calculate total price
  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  // Add item to cart
  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find(
        (line) => line.item.id === item.id
      )

      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...prev, { item, qty: 1 }]
    })
  }

  // Increase or decrease quantity
  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  // Remove item from cart
  function removeFromCart(itemId) {
    setCart((prev) =>
      prev.filter((line) => line.item.id !== itemId)
    )
  }

  // Clear cart after placing order
  function clearCart() {
    setCart([])
  }

  const value = useMemo(() => ({
    cart,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart
  }), [cart, count, total])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider