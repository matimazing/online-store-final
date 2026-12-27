import { Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import ProductsPage from '../pages/Products/ProductsPage.jsx';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage.jsx';
import FavoritesPage from '../pages/Favorites/FavoritesPage.jsx';
import CartPage from '../pages/Cart/CartPage.jsx';
import ProfilePage from '../pages/Profile/ProfilePage.jsx';
import ProfileInfo from '../pages/Profile/ProfileInfo.jsx';
import OrdersPage from '../pages/Profile/OrdersPage.jsx';
import SettingsPage from '../pages/Profile/SettingsPage.jsx';
import LoginPage from '../pages/Login/LoginPage.jsx';
import RegisterPage from '../pages/Register/RegisterPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* защищённые страницы + вложенные маршруты через Outlet */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />}>
            <Route index element={<ProfileInfo />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
