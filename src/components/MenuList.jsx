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

function MenuList({ items, selectedTags, setSelectedTags }) {
  function handleTagChange(tag) {
    setSelectedTags((previousTags) =>
      previousTags.includes(tag)
        ? previousTags.filter((t) => t !== tag)
        : [...previousTags, tag]
    )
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
        Showing {items.length} items
      </p>

      {items.length === 0 ? (
        <p className="muted">
          {selectedTags.length === 0
            ? 'No items on this menu yet.'
            : 'No items match your selected preferences.'}
        </p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MenuList