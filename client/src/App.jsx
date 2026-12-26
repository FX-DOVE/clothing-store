import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Styles from './pages/Styles.jsx';
import StyleDetail from './pages/StyleDetail.jsx';
import RequestStyle from './pages/RequestStyle.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import NotFound from './pages/NotFound.jsx';
import AccountLayout from './pages/account/AccountLayout.jsx';
import AccountOverview from './pages/account/AccountOverview.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminProducts from './pages/admin/AdminProducts.jsx';
import AdminRequests from './pages/admin/AdminRequests.jsx';
import AdminSettings from './pages/admin/AdminSettings.jsx';

function LegacyProductRedirect() {
  const { id } = useParams();
  return <Navigate to={`/style/${id}`} replace />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  // Key on the top-level section so query-string filter changes don't replay the transition.
  const section = location.pathname.split('/')[1] || 'home';
  return (
    <div key={section} className="route-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/styles" element={<Styles />} />
        <Route path="/style/:id" element={<StyleDetail />} />
        <Route path="/request" element={<RequestStyle />} />
        <Route path="/request/:id" element={<RequestStyle />} />

        {/* Old shop routes now lead to the style gallery */}
        <Route path="/shop" element={<Navigate to="/styles" replace />} />
        <Route path="/product/:id" element={<LegacyProductRedirect />} />
        <Route path="/cart" element={<Navigate to="/styles" replace />} />
        <Route path="/checkout" element={<Navigate to="/styles" replace />} />
        <Route path="/checkout/callback" element={<Navigate to="/styles" replace />} />
        <Route path="/order/:id" element={<Navigate to="/styles" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <AccountLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AccountOverview />} />
          <Route path="*" element={<Navigate to="/account" replace />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<Navigate to="/admin/styles" replace />} />
          <Route path="styles" element={<AdminProducts />} />
          <Route path="requests" element={<AdminRequests />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Header />
      <main className="main">
        <AnimatedRoutes />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileBottomNav />
    </div>
  );
}
