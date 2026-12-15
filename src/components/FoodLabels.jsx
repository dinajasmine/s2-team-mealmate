const badge = {
  display: 'inline-block',
  padding: '2px 8px',
  borderRadius: '12px',
  fontSize: '12px',
  marginRight: '6px',
  marginTop: '4px',
}

function FoodLabels({ label }) {
  if (!label) {
    return <span style={{ ...badge, background: '#eee', color: '#555' }}>Not labelled yet</span>
  }

  const allergens = label.allergens || []

  return (
    <div>
      {label.halal ? (
        <span style={{ ...badge, background: '#d9f2e1', color: '#1b5e20' }}>✔ Halal</span>
      ) : (
        <span style={{ ...badge, background: '#fde0dc', color: '#b71c1c' }}>Not halal</span>
      )}

      {allergens.length === 0 ? (
        <span style={{ ...badge, background: '#eee', color: '#555' }}>No allergens listed</span>
      ) : (
        allergens.map((a) => (
          <span key={a} style={{ ...badge, background: '#fff3cd', color: '#7a5b00' }}>
            ⚠ {a}
          </span>
        ))
      )}
    </div>
  )
}

export default FoodLabels