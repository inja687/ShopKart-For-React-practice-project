import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { ToastContainer } from './components/ToastContainer';
import { Footer } from './components/Footer';
import AppRoutes from './routes/AppRoutes';

const AppContent = () => {
  return (
    <div className="app-container">
      {/* Sticky Top Header */}
      <Navbar />

      {/* React Router Pages */}
      <main className="main-content">
        <AppRoutes />
      </main>

      {/* Global Overlays & Drawers */}
      <QuickViewModal />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}