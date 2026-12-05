// Feature: Availability · owner 2410946
// Allows vendors to mark their menu items as sold out

import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToAllMenu, addMenuItem, setItemAvailable, setItemSoldOut, deleteMenuItem } from '../services/vendors.js'

const DIETARY_TAGS = [
  'Heavy Food',
  'Light Food',
  'Beverage',
  'Refreshing',
  'Rice',
  'Noodles',
  'Bread',
]

const EMPTY = { name: '', description: '', price: '', category: '', photoUrl: '', tags: [] }

function MenuManager({ vendorId }) {
  const { data: menu } = useSubscription(subscribeToAllMenu, [vendorId], [])
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const handleChange = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  function handleTagChange(tag, checked) {
    setValues((prev) => ({
      ...prev,
      tags: checked ? [...prev.tags, tag] : prev.tags.filter((t) => t !== tag),
    }))
  }

  async function handleAdd(e) {
    e.preventDefault()
    const price = Number(values.price)
    if (!values.name.trim() || !(price > 0)) return setError('Name and a price above 0 are required.')
    setError('')
    try {
      await addMenuItem(vendorId, { ...values, name: values.name.trim(), price })
      setValues(EMPTY)
    }
    catch (err) { setError(err.message) }
  }

  return (
    <div className="dash-grid">
      <ul className="card cart-list">
        {menu.map((item) => (
          <li key={item.id} className="cart-line">
            <p className="cart-name">{item.name} · RM {Number(item.price).toFixed(2)}</p>
            <p>Tags: {(item.tags ?? []).join(', ') || 'No tags'}</p>

            {/* Feature: Availability · owner 2410946 */}
            {/* Let the vendor mark an item as sold out. */}
            <label>
              <input
                type="checkbox"
                checked={item.soldOut === true || item.available === false}
                onChange={(e) => setItemSoldOut(vendorId, item.id, e.target.checked)}
              />
              Sold out
            </label>

            <button type="button" className="link danger" onClick={() => deleteMenuItem(vendorId, item.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <form className="card form" onSubmit={handleAdd}>
        <h3>Add an item</h3>
        {['name', 'description', 'price', 'category', 'photoUrl'].map((f) => (
          <input key={f} name={f} placeholder={f === 'photoUrl' ? 'Photo link (optional)' : f}
            type={f === 'price' ? 'number' : 'text'} value={values[f]} onChange={handleChange} />
        ))}

        <h4>Dietary Tags</h4>
        {DIETARY_TAGS.map((tag) => (
          <label key={tag}>
            <input type="checkbox" checked={values.tags.includes(tag)}
              onChange={(e) => handleTagChange(tag, e.target.checked)} />
            {tag}
          </label>
        ))}

        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn">Add item</button>
      </form>
    </div>
  )
}

export default MenuManager