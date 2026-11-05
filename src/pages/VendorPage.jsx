import { useParams } from 'react-router'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import useOutletVendors from '../hooks/useOutletVendors.js'

function VendorPage() {
  const { id } = useParams()

  const { vendors, loading, error, reload } = useOutletVendors()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return <h2>Vendor not found.</h2>
  }

  return (
    <div>
      <h2>{vendor.name}</h2>

      <p className="muted">{vendor.location}</p>

      <p className="muted">Open: {vendor.openHours}</p>

      <MenuList items={vendor.menu} />
    </div>
  )
}

export default VendorPage