import {
  BrowserRouter,
  Routes,
  Route,
  Outlet
} from 'react-router'

import CartProvider from './context/CartProvider.jsx'
import useVendors from './hooks/useVendors.js'

import Layout from './pages/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// Get vendor data and share it with the pages
function AppLayout() {
  const vendorData = useVendors()

  return (
    <Outlet context={vendorData} />
  )
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route element={<AppLayout />}>
              <Route index element={<HomePage />} />

              <Route
                path="vendor/:id"
                element={<VendorPage />}
              />

              <Route
                path="cart"
                element={<CartPage />}
              />

              <Route
                path="orders"
                element={<OrdersPage />}
              />

              <Route
                path="*"
                element={<NotFoundPage />}
              />
            </Route>
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App