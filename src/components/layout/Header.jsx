import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import Button from '../common/Button.jsx';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const { favoriteIds } = useFavorites();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">
          Online Store
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          <NavLink to="/products" className={linkClass}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Избранное ({favoriteIds.length})
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Корзина ({totalCount})
          </NavLink>

          <Button variant="secondary" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label="Тёмная тема">{theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</Button>
          {user ? (
            <>
              <NavLink to="/profile" className={linkClass}>
                Профиль
              </NavLink>
              <Button variant="secondary" onClick={logout}>
                Выйти
              </Button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Войти
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
