// Feature: Availability · owner 2410946
// Allows vendors to edit and save their shop opening hours

import { useState } from 'react'
import { setVendorOpenHours } from '../../services/vendors.js'

// Allows the vendor to edit and save the shop's opening hours.
function OpeningHoursEditor({ vendor }) {

  // Store the opening hours and status message.
  const [openHours, setOpenHours] = useState(vendor.openHours || '')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // Save the updated opening hours to Firestore.
  async function handleSave(e) {
    e.preventDefault()

    // Make sure the input is not empty.
    if (!openHours.trim()) {
      setMessage('Please enter opening hours.')
      return
    }

    setSaving(true)
    setMessage('')

    try {
      // Update only the openHours field for this shop.
      await setVendorOpenHours(vendor.id, openHours.trim())
      setMessage('Opening hours updated!')
    } catch (error) {
      // Show an error if Firestore update fails.
      setMessage(error.message)
    } finally {
      // Allow the vendor to save again.
      setSaving(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSave}>
      <h3>Opening Hours</h3>

      {/* Input for editing the shop's opening hours. */}
      <input
        type="text"
        value={openHours}
        onChange={(e) => setOpenHours(e.target.value)}
        placeholder="e.g. 8:00 AM - 6:00 PM"
      />

      {/* Submit the updated opening hours. */}
      <button type="submit" className="btn" disabled={saving}>
        {saving ? 'Saving...' : 'Save Hours'}
      </button>

      {/* Display success or error messages. */}
      {message && <p>{message}</p>}
    </form>
  )
}

export default OpeningHoursEditor