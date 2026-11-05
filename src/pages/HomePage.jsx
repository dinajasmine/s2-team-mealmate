import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import useOutletVendors from '../hooks/useOutletVendors.js'

function HomePage() {
  const { vendors, loading, error, reload } = useOutletVendors()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  return (
    <div>
      <h2>Available Vendors</h2>

      <div className="vendor-list">
        {vendors.map((vendor) => (
          <VendorCard
            key={vendor.id}
            vendor={vendor}
          />
        ))}
      </div>
    </div>
  )
}

export default HomePage