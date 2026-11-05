import { useMemo } from 'react'
import { CartContext } from './cart-context.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

function CartProvider({ children }) {

  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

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

  // Place order and save order history
  function placeOrder(details) {
    const order = {
      id: Date.now(),
      ...details,
      items: cart,
      total: total,
      date: new Date().toLocaleString()
    }

    setOrders((prev) => [...prev, order])
    setCart([])

    return order
  }

  const value = useMemo(() => ({
    cart,
    orders,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    placeOrder
  }), [cart, orders, count, total])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider