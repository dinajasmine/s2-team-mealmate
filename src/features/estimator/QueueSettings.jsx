// Feature: Queue estimator
// Owner: 2415830
// Vendor dashboard: set prep time, and keep the queue length up to date.

import { useEffect, useState } from 'react'
import { useSubscription } from '../../hooks/useSubscription.js'
import { subscribeToVendorOrders } from '../../services/orders.js'
import { setPrepMinutes, setQueueLength } from '../../services/estimator.js'
import { countActiveOrders } from './estimate.js'

function QueueSettings({ vendor, ownerUid }) {
  const [minutes, setMinutes] = useState(String(vendor.prepMinutes ?? 10))
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // The vendor can read their own orders, so the count is done here.
  // (Students cannot read other students' orders: see firestore.rules.)
  const { data: orders, loading } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
  const active = countActiveOrders(orders)

  // When the number of active orders changes, save it on the shop document.
  useEffect(() => {
    if (loading || vendor.queueLength === active) return
    setQueueLength(vendor.id, active).catch((err) => setMessage(err.message))
  }, [loading, active, vendor.id, vendor.queueLength])

  async function handleSave(e) {
    e.preventDefault()
    const value = Number(minutes)
    if (!Number.isInteger(value) || value < 1 || value > 120) {
      setMessage('Enter a whole number from 1 to 120.')
      return
    }
    setSaving(true)
    setMessage('')
    try {
      await setPrepMinutes(vendor.id, value)
      setMessage('Prep time updated!')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSave}>
      <h3>Queue estimator</h3>
      <p className="muted">Orders in the queue now: {active}</p>

      <label htmlFor="prep-minutes">Minutes to prepare one order</label>
      <input
        id="prep-minutes"
        type="number"
        min="1"
        max="120"
        value={minutes}
        onChange={(e) => setMinutes(e.target.value)}
      />

      <button type="submit" className="btn" disabled={saving}>
        {saving ? 'Saving...' : 'Save prep time'}
      </button>

      {message && <p>{message}</p>}
    </form>
  )
}

export default QueueSettings
