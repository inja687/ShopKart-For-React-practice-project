import { Routes, Route } from "react-router-dom";

import { HomeCatalog } from "../components/HomeCatalog";
import { CartPage } from "../components/CartPage";
import { WishlistPage } from "../components/WishlistPage";
import { ProductDetail } from "../components/ProductDetail";
import { Checkout } from "../components/Checkout";
import { OrderConfirmation } from "../components/OrderConfirmation";
import { OrderTracking } from "../components/OrderTracking";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeCatalog />} />

      <Route path="/products/:id" element={<ProductDetail />} />

      <Route path="/cart" element={<CartPage />} />

      <Route path="/wishlist" element={<WishlistPage />} />

      <Route path="/checkout" element={<Checkout />} />

      <Route
        path="/order-confirmation"
        element={<OrderConfirmation />}
      />

      <Route
        path="/track-order"
        element={<OrderTracking />}
      />
    </Routes>
  );
}

export default AppRoutes;