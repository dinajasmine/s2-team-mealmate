// Feature: Availability · owner 2410946
// Integrates the opening hours editor into the vendor dashboard

import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToMyVendor, setVendorOpen } from '../services/vendors.js'
import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'
import OpeningHoursEditor from '../features/availability/OpeningHoursEditor.jsx'
import QueueSettings from '../features/estimator/QueueSettings.jsx'

function DashboardPage() {
  const { user } = useAuth()

  // Get the shop owned by the current vendor.
  const { data: vendor, loading } = useSubscription(
    subscribeToMyVendor,
    [user?.uid]
  )

  if (loading) return <Loading />

  // Show an application link if the user does not own a shop.
  if (!vendor) {
    return <p className="muted">
      You do not own a shop yet. <Link to="/become-vendor">Apply</Link>.
    </p>
  }

  return (
    <section>
      <h2 className="section-title">{vendor.name} dashboard</h2>

      {/* Allow the vendor to change the shop's open status. */}
      <label>
        <input
          type="checkbox"
          checked={Boolean(vendor.isOpen)}
          onChange={(e) => setVendorOpen(vendor.id, e.target.checked)}
        />
        Open now
      </label>

      {/* Feature: Availability · owner 2410946 */}
      {/* Allow the vendor to edit shop opening hours. */}
      <OpeningHoursEditor vendor={vendor} />

      {/* Feature: Queue estimator · owner 2415830 */}
      <QueueSettings vendor={vendor} ownerUid={user.uid} />

      <VendorOrders ownerUid={user.uid} />

      {/* Allow the vendor to manage menu items. */}
      <QueueBadge vendor={vendor} />
      <MenuManager vendorId={vendor.id} />
    </section>
  )
}

export default DashboardPage