import { useOutletContext } from 'react-router'

function useOutletVendors() {
  return useOutletContext()
}

export default useOutletVendors