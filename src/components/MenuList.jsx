
import { useState } from 'react'
import MenuItemCard from './MenuItemCard.jsx'

const DIETARY_TAGS = [
  'Heavy Food',
  'Light Food',
  'Beverage',
  'Refreshing',
  'Rice',
  'Noodles',
  'Bread',
]

function MenuList({ items, onAdd }) {
  const [selectedTags, setSelectedTags] = useState([])

  // Adds tag when checked and removes it when unchechked
  function handleTagChange(tag) {
    setSelectedTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag]
    )
  }

  const filteredItems = items.filter((item) =>
    selectedTags.every((tag) => item.tags?.includes(tag))
  )

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div>
      <div className="dietary-filter">
        <h3>Dietary Preferences</h3>

        {DIETARY_TAGS.map((tag) => (
          <label key={tag}>
            <input
              type="checkbox"
              checked={selectedTags.includes(tag)}
              onChange={() => handleTagChange(tag)}
            />
            {tag}
          </label>
        ))}
      </div>

      <p className="muted">
        Showing {filteredItems.length} of {items.length} items
      </p>

      {filteredItems.length === 0 ? (
        <p className="muted">
          No items match your selected preferences.
        </p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList
