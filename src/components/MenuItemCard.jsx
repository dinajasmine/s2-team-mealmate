import useCart from '../hooks/useCart.js'
import FoodLabels from '../components/FoodLabels.jsx'      // added by 2413486
import { useFoodLabel } from '../services/foodLabels.js'

function MenuItemCard({ item }) {
  const { addToCart } = useCart()
   const label = useFoodLabel(item.id)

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

      <button
        className="btn"
        disabled={!item.available}
        onClick={() => addToCart(item)}
      >
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default MenuItemCard