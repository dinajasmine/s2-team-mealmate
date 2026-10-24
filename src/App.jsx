
import { useEffect, useState } from 'react'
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
  // B2: State for fetched vendor data
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // Existing app state
  const [selectedVendorId, setSelectedVendorId] = useState(null)
  const [cart, setCart] = useState([])
  const [view, setView] = useState('menu')
  const [lastOrder, setLastOrder] = useState(null)

  // B6: Selected filter tags
  const [selectedTags, setSelectedTags] = useState([])

  // B2: Fetch vendors.json
  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError(null)

    fetch('/api/vendors.json', {
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }

        return res.json()
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Vendor data must be a JSON array')
        }

        setVendors(data)

        // Keep the current selection, or select the first vendor
        setSelectedVendorId(
          (current) => current ?? data[0]?.id ?? null
        )
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [reloadKey])

  // Find the selected vendor
  const selectedVendor = vendors.find(
    (vendor) => vendor.id === selectedVendorId
  )

  // B6: Show items that contain EVERY selected tag
  const filteredMenu = selectedVendor
    ? selectedVendor.menu.filter((item) =>
        selectedTags.every((tag) =>
          item.tags?.includes(tag)
        )
      )
    : []

  // B6: Add or remove a selected tag
  function handleTagChange(tag) {
    setSelectedTags((prevTags) =>
      prevTags.includes(tag)
        ? prevTags.filter((t) => t !== tag)
        : [...prevTags, tag]
    )
  }

  // B3: Add an item or increase its quantity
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

  // B3: Increase or decrease quantity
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

  // B3: Remove an item
  function handleRemove(itemId) {
    setCart((prevCart) =>
      prevCart.filter((line) => line.item.id !== itemId)
    )
  }

  // B3: Total number of items in the cart
  const cartCount = cart.reduce(
    (sum, line) => sum + line.qty,
    0
  )

  // B3: Total cart price
  const cartTotal = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  // B5: Place an order and save its total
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

  // Show loading while fetching the JSON
  if (loading) {
    content = (
      <main className="container">
        <h2 className="section-title">Loading menus...</h2>
      </main>
    )
  } else if (error) {
    // Show the error and let the user retry
    content = (
      <main className="container">
        <h2 className="section-title">Unable to load menus</h2>
        <p>Error: {error}</p>

        <button
          type="button"
          onClick={() => setReloadKey((key) => key + 1)}
        >
          Try Again
        </button>
      </main>
    )
  } else if (view === 'cart') {
    // Cart view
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
              onClick={() => handlePlaceOrder()}
            >
              Place Order
            </button>
          </>
        )}
      </main>
    )
  } else if (view === 'done') {
    // Order-placed view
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
    // Menu view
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
