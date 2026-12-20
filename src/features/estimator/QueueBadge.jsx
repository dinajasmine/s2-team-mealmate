// Feature: Queue estimator
// Owner: 2415830
// Shows "About 14 min" on a shop, so students know before they order.

import { estimateMinutes } from './estimate.js'

function QueueBadge({ vendor }) {
  // Shops without prepMinutes have not set an estimate yet.
  if (vendor.prepMinutes == null) return null

  const waiting = vendor.queueLength ?? 0
  const minutes = estimateMinutes(vendor.prepMinutes, waiting)

  return (
    <p className="tag" role="status">
      About {minutes} min · {waiting} {waiting === 1 ? 'order' : 'orders'} ahead
    </p>
  )
}

export default QueueBadge
