import { useSearchParams } from 'react-router'
import MenuItemCard from './MenuItemCard.jsx'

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

  const [searchParams, setSearchParams] = useSearchParams()

  // Get selected tags from the URL
  const selectedTags = searchParams.getAll('tag')

  // Add or remove selected tags
  function handleTagChange(tag) {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]

    // Update the URL
    setSearchParams((params) => {
      params.delete('tag')

      updatedTags.forEach((t) => {
        params.append('tag', t)
      })

      return params
    })
  }

  // Show items containing every selected tag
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
            <MenuItemCard
              key={item.id}
              item={item}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList