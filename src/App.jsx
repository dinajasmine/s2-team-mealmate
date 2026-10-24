
import { useState } from 'react'
import vendors from './data/vendors.js'
import Header from './components/Header.jsx'
import VendorCard from './components/VendorCard.jsx'
import MenuList from './components/MenuList.jsx'
import Footer from './components/Footer.jsx'

const DIETARY_TAGS = [
  'spicy',
  'traditional',
  'refreshing',
  'stir-fried'
]

function App() {
  const [selectedVendorId, setSelectedVendorId] = useState(vendors[0].id)
  const [cart, setCart] = useState([])
  const [view, setView] = useState('menu')
  const [lastOrder, setLastOrder] = useState(null)

  // B6: Store the selected dietary tags
  const [selectedTags, setSelectedTags] = useState([])

  const selectedVendor = vendors.find(
    (v) => v.id === selectedVendorId
  )

  // B6: Filter menu items by every selected dietary tag
  const filteredMenu = selectedVendor
    ? selectedVendor.menu.filter((item) =>
        selectedTags.every((tag) =>
          item.tags?.includes(tag)
        )
      )
    : []

  // B6: Handle checkbox changes
  function handleTagChange(tag) {
    setSelectedTags((prevTags) =>
      prevTags.includes(tag)
        ? prevTags.filter((t) => t !== tag)
        : [...prevTags, tag]
    )
  }

  // Add an item or increase its quantity
  function handleAddToCart(item) {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (line) => line.item.id === item.id
      )

      if (existingItem) {
        return prevCart.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...prevCart, { item, qty: 1 }]
    })
  }

  // Increase or decrease quantity
  function handleChangeQty(itemId, delta) {
    setCart((prevCart) =>
      prevCart
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  // Remove an item completely
  function handleRemove(itemId) {
    setCart((prevCart) =>
      prevCart.filter((line) => line.item.id !== itemId)
    )
  }

  // Calculate total quantity in the cart
  const cartCount = cart.reduce(
    (total, line) => total + line.qty,
    0
  )

  // Calculate total price in the cart
  const cartTotal = cart.reduce(
    (total, line) => total + line.item.price * line.qty,
    0
  )

  // Place an order and save the order total
  function handlePlaceOrder(details = {}) {
    if (cart.length === 0) return

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    setLastOrder({ ...details, total })
    setCart([])
    setView('done')
  }

  let content

  if (view === 'cart') {
    content = (
      <main className="container">
        <h2 className="section-title">Your Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((line) => (
              <div className="cart-line" key={line.item.id}>
                <div>
                  <h3>{line.item.name}</h3>

                  <p>
                    RM {line.item.price.toFixed(2)} × {line.qty}
                  </p>

                  <p>
                    Subtotal: RM{' '}
                    {(line.item.price * line.qty).toFixed(2)}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      handleChangeQty(line.item.id, -1)
                    }
                  >
                    -
                  </button>

                  <span> {line.qty} </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleChangeQty(line.item.id, 1)
                    }
                  >
                    +
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemove(line.item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <h3>Total: RM {cartTotal.toFixed(2)}</h3>

            <button
              type="button"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </>
        )}
      </main>
    )
  } else if (view === 'done') {
    content = (
      <main className="container">
        <h2 className="section-title">Order placed!</h2>

        <p>
          Total: RM {(lastOrder?.total ?? 0).toFixed(2)}
        </p>

        <button
          type="button"
          onClick={() => setView('menu')}
        >
          Back to Vendors
        </button>
      </main>
    )
  } else {
    content = (
      <main className="container">
        <section>
          <h2 className="section-title">Choose a vendor</h2>

          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                isSelected={vendor.id === selectedVendorId}
                onSelect={setSelectedVendorId}
              />
            ))}
          </div>
        </section>

        {selectedVendor && (
          <section>
            <h2 className="section-title">
              Menu: {selectedVendor.name}
            </h2>

            {/* B6: Dietary tag filters */}
            <div className="dietary-filter">
              <h3>Filter by dietary tags</h3>

              <p>
                Select one or more tags to filter the menu.
              </p>

              <div className="dietary-options">
                {DIETARY_TAGS.map((tag) => (
                  <label key={tag}>
                    <input
                      type="checkbox"
                      checked={selectedTags.includes(tag)}
                      onChange={() => handleTagChange(tag)}
                    />

                    {' '}{tag}
                  </label>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedTags([])}
                disabled={selectedTags.length === 0}
              >
                Clear Filters
              </button>
            </div>

            <p>
              Showing {filteredMenu.length} of{' '}
              {selectedVendor.menu.length} items
            </p>

            <MenuList
              items={filteredMenu}
              onAdd={handleAddToCart}
            />
          </section>
        )}
      </main>
    )
  }

  return (
    <>
      <Header
        cartCount={cartCount}
        onShowMenu={() => setView('menu')}
        onShowCart={() => setView('cart')}
      />

      {content}

      <Footer />
    </>
  )
}

export default App
