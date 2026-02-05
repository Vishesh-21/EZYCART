import { Routes, Route } from "react-router-dom";
import { HomePage } from "../pages/home-page/home-page";
import { CollectionPage } from "../pages/collection-page/collection-page";
import { AboutPage } from "../pages/about-page/about-page";
import { ContactPage } from "../pages/contact-page/contact-page";
import { ProductPage } from "../pages/product-page/product-page";
import { CartPage } from "../pages/cart-page/cart-page";
import { LoginPage } from "../pages/login-page/login-page";
import { PlaceOrderPage } from "../pages/place-order-page/place-order-page";
import { OrderPage } from "../pages/order-page/order-page";
import { ProfilePage } from "../pages/profile-page/profile-page";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/collection" element={<CollectionPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/product/:productId" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/place-order" element={<PlaceOrderPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/orders" element={<OrderPage />} />
    </Routes>
  );
};
