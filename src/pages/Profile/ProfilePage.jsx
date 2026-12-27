import { NavLink, Outlet } from 'react-router-dom';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

// Layout профиля: общая шапка + <Outlet /> для вложенных страниц
export default function ProfilePage() {
  return (
    <section>
      <h1>Профиль</h1>
      <nav className="profile-nav" aria-label="Разделы профиля">
        <NavLink end to="/profile" className={linkClass}>
          Информация
        </NavLink>
        <NavLink to="/profile/orders" className={linkClass}>
          Мои заказы
        </NavLink>
        <NavLink to="/profile/settings" className={linkClass}>
          Настройки
        </NavLink>
      </nav>
      <Outlet />
    </section>
  );
}
