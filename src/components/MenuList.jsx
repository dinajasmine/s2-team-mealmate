import { useState } from 'react'
import MenuItemCard from './MenuItemCard.jsx'
import { useAuth } from '../hooks/useAuth.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

const DIETARY_TAGS = [
  'Heavy Food',
  'Light Food',
  'Beverage',
  'Refreshing',
  'Rice',
  'Noodles',
  'Bread'
]

function MenuList({ items }) {
  const { user } = useAuth()

  // Show the correct filter state for each user
  if (user) {
    return (
      <UserMenuList
        key={user.uid}
        items={items}
        user={user}
      />
    )
  }

  return <GuestMenuList items={items} />
}

// Save dietary preferences for logged-in users
function UserMenuList({ items, user }) {
  const [selectedTags, setSelectedTags] = useLocalStorage(
    'ce-diet-' + user.uid,
    []
  )

  return (
    <MenuListContent
      items={items}
      selectedTags={selectedTags}
      setSelectedTags={setSelectedTags}
    />
  )
}

// Guests can filter, but their selections are not saved
function GuestMenuList({ items }) {
  const [selectedTags, setSelectedTags] = useState([])

  return (
    <MenuListContent
      items={items}
      selectedTags={selectedTags}
      setSelectedTags={setSelectedTags}
    />
  )
}

// Shared dietary filter and menu display
function MenuListContent({ items, selectedTags, setSelectedTags }) {

  function handleTagChange(tag) {
    setSelectedTags((previousTags) =>
      previousTags.includes(tag)
        ? previousTags.filter((t) => t !== tag)
        : [...previousTags, tag]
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
        <h3>Food Preferences</h3>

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
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList