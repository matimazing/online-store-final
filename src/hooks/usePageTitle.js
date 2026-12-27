import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES = {
  '/': 'Главная',
  '/products': 'Каталог',
  '/favorites': 'Избранное',
  '/cart': 'Корзина',
  '/login': 'Вход',
  '/register': 'Регистрация',
  '/profile': 'Профиль',
  '/profile/orders': 'Мои заказы',
  '/profile/settings': 'Настройки',
};

export default function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalized = pathname.replace(/\/$/, '') || '/';
    const title = TITLES[normalized] || (normalized.startsWith('/products/') ? 'Товар' : '404');
    document.title = title + ' | Online Store';
  }, [pathname]);
}
