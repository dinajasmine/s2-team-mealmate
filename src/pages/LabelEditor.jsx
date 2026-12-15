import { useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import FoodLabels from '../components/FoodLabels.jsx'
import {
  ALLERGEN_LIST, fetchMyShops, fetchMenu, saveLabel, useFoodLabels,
} from '../services/foodLabels.js'

function LabelEditor() {
  const [user, setUser] = useState(null)
  const [shop, setShop] = useState(null)
  const [menu, setMenu] = useState([])
  const [drafts, setDrafts] = useState({})
  const [message, setMessage] = useState('')
  const saved = useFoodLabels()

  // Who is logged in?
  useEffect(() => onAuthStateChanged(getAuth(), setUser), [])

  // Load my shop and its menu
  useEffect(() => {
    if (!user) return
    async function load() {
      try {
        const shops = await fetchMyShops(user.uid)
        if (shops.length === 0) {
          setMessage('No shop found for your account. In Firestore, check that your shop has ownerUid = your uid.')
          return
        }
        setShop(shops[0])
        setMenu(await fetchMenu(shops[0].id))
      } catch (err) {
        setMessage(`Failed: ${err.message}`)
      }
    }
    load()
  }, [user])

  // The label to show for an item: my edits, else saved, else empty
  function current(itemId) {
    return drafts[itemId] || saved[itemId] || { halal: false, allergens: [] }
  }

  function change(itemId, patch) {
    setDrafts({ ...drafts, [itemId]: { ...current(itemId), ...patch } })
  }

  function toggleAllergen(itemId, name) {
    const list = current(itemId).allergens || []
    const next = list.includes(name) ? list.filter((a) => a !== name) : [...list, name]
    change(itemId, { allergens: next })
  }

  async function handleSave(itemId) {
    const c = current(itemId)
    setMessage('Saving…')
    try {
      await saveLabel({
        itemId,
        vendorId: shop.id,
        ownerUid: user.uid,
        halal: !!c.halal,
        allergens: c.allergens || [],
      })
      setMessage(`Saved label for ${itemId}`)
    } catch (err) {
      setMessage(`Failed: ${err.message}`)
    }
  }

  if (!user) return <section className="card"><p>Please log in as a vendor first.</p></section>

  return (
    <section className="card">
      <h2 className="section-title">Halal and Allergen Labels</h2>
      {shop && <p>Shop: {shop.name}</p>}
      {message && <p>{message}</p>}

      {menu.map((item) => {
        const c = current(item.id)
        return (
          <div key={item.id} style={{ borderTop: '1px solid #ddd', padding: '12px 0' }}>
            <strong>{item.name}</strong> (RM {item.price})

            <div>
              <label>
                <input
                  type="checkbox"
                  checked={!!c.halal}
                  onChange={(e) => change(item.id, { halal: e.target.checked })}
                />{' '}
                Halal
              </label>
            </div>

            <div>
              {ALLERGEN_LIST.map((name) => (
                <label key={name} style={{ marginRight: '12px' }}>
                  <input
                    type="checkbox"
                    checked={(c.allergens || []).includes(name)}
                    onChange={() => toggleAllergen(item.id, name)}
                  />{' '}
                  {name}
                </label>
              ))}
            </div>

            <FoodLabels label={c} />
            <button className="btn" onClick={() => handleSave(item.id)}>Save label</button>
          </div>
        )
      })}
    </section>
  )
}

export default LabelEditor