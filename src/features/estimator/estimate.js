// Feature: Queue estimator
// Owner: 2415830

// The vendor sets prepMinutes (time to make one order).
// Each order already waiting adds a little more time, because the kitchen
// cooks several orders at the same time.
export const EXTRA_MINUTES_PER_ORDER = 2

// Orders that are still being handled by the shop.
const ACTIVE_STATUSES = ['Received', 'Preparing']

// Estimated minutes for a student who orders now.
export function estimateMinutes(prepMinutes, queueLength = 0) {
  return prepMinutes + queueLength * EXTRA_MINUTES_PER_ORDER
}

// How many orders are in the queue right now.
export function countActiveOrders(orders) {
  return orders.filter((o) => ACTIVE_STATUSES.includes(o.status)).length
}
