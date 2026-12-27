import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import Button from '../common/Button.jsx';

const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';
const categoryLink = (category) => '/products?category=' + encodeURIComponent(category);

export default function Header() {
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const { favoriteIds } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="season-bar">ПОДБОРКА СЕЗОНА · WINTER EDIT 2027</div>
      <div className="header__inner">
        <Link to="/" className="logo" aria-label="FORMA, главная">FORMA<span>.</span></Link>
        <nav className="nav primary-nav" aria-label="Основная навигация">
          <NavLink to="/products" className={linkClass}>Каталог</NavLink>
          <Link to={categoryLink("men's clothing")} className="nav-link">Мужчинам</Link>
          <Link to={categoryLink("women's clothing")} className="nav-link">Женщинам</Link>
          <Link to={categoryLink("jewelery")} className="nav-link">Украшения</Link>
          <Link to={categoryLink("electronics")} className="nav-link">Электроника</Link>
        </nav>
        <nav className="nav account-nav" aria-label="Личный кабинет">
          <NavLink to="/favorites" className={linkClass}><span aria-hidden="true">♡</span> Избранное ({favoriteIds.length})</NavLink>
          <NavLink to="/cart" className={linkClass}>Корзина ({totalCount})</NavLink>
          <Button variant="secondary" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label="Тёмная тема" className="theme-toggle">{theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</Button>
          {user ? <>
            <NavLink to="/profile" className={linkClass}>Профиль</NavLink>
            <Button variant="secondary" onClick={logout}>Выйти</Button>
          </> : <NavLink to="/login" className={linkClass}>Войти</NavLink>}
        </nav>
      </div>
    </header>
  );
}
