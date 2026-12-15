// Feature: Availability · owner 2410946
// Displays sold-out status and disables ordering for unavailable items


import useCart from '../hooks/useCart.js'
import FoodLabels from '../components/FoodLabels.jsx'      // added by 2413486
import { useFoodLabel } from '../services/foodLabels.js'

function MenuItemCard({ item }) {
  const { addToCart } = useCart()
   const label = useFoodLabel(item.id)

  // Feature: Availability · owner 2410946
  // Check both fields to support older menu items.
  const soldOut = item.soldOut === true || item.available === false

  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">
        {item.photoUrl ? (
          <img
            src={item.photoUrl}
            alt={item.name}
            className="menu-photo"
          />
        ) : (
          item.name.charAt(0)
        )}
      </div>

      <h3>{item.name}</h3>

      <p className="muted">{item.description}</p>

       <FoodLabels label={label} />

      <p className="price">
        RM {item.price.toFixed(2)}
      </p>

      {/* Disable ordering when the item is sold out. */}
      <button
        className="btn"
        disabled={soldOut}
        onClick={() => addToCart(item)}
      >
        {soldOut ? 'Sold out' : 'Add to cart'}
      </button>
    </article>
  )
}

export default MenuItemCard