import { BrowserRouter, Routes, Route, Outlet,} from 'react-router'

import CartProvider from './context/CartProvider.jsx'
import useVendors from './hooks/useVendors.js'
import { AuthProvider } from './context/AuthProvider.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'
import LabelEditor from './pages/LabelEditor.jsx'

import Layout from './pages/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SeedPage from './pages/SeedPage.jsx'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'

// Get vendor data and share it with the pages.
function AppLayout() {
  const vendorData = useVendors()

  return <Outlet context={vendorData} />
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route element={<AppLayout />}>
                {/* Public pages */}
                <Route index element={<HomePage />} />
                <Route path="vendor/:id" element={<VendorPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                {/* Protected pages */}
                <Route element={<ProtectedRoute />}>
                  <Route path="cart" element={<CartPage />} />
                  <Route path="orders" element={<OrdersPage />} />

                  {/* Student-only page */}
                  <Route element={<RoleRoute roles={['student']} />}>
                    <Route
                      path="become-vendor"
                      element={<BecomeVendorPage />}
                    />
                  </Route>

                  {/* Admin-only page */}
                  <Route element={<RoleRoute roles={['admin']} />}>
                    <Route path="admin" element={<AdminPage />} />
                  </Route>
                </Route>

                {/* Vendor-only Dashboard page */}
                <Route element={<RoleRoute roles={['vendor']} />}>
                  <Route path="dashboard" element={<DashboardPage />} />
                </Route>

                {/* Seed page */}
                <Route path="seed" element={<SeedPage />} />

                {/* Fallback page */}
                <Route path="*" element={<NotFoundPage />} />
                
                {/* Labels page */}
                <Route path="/labels" element={<LabelEditor />} />
              </Route>
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App