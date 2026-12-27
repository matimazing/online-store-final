import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { loginAs, mockApi, renderApp } from './testUtils.jsx';

describe('Маршрутизация', () => {
  beforeEach(() => {
    mockApi();
  });

  it.each([
    ['/', 'Добро пожаловать в Online Store'],
    ['/products', 'Каталог'],
    ['/favorites', 'Избранное'],
    ['/cart', 'Корзина'],
    ['/login', 'Вход'],
    ['/register', 'Регистрация'],
  ])('страница %s открывается', async (route, heading) => {
    renderApp(route);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('неизвестный URL показывает 404', () => {
    renderApp('/some/unknown/page');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('/404 тоже показывает страницу «не найдено»', () => {
    renderApp('/404');
    expect(screen.getByRole('heading', { name: 'Страница не найдена' })).toBeInTheDocument();
  });

  it('/profile без авторизации перенаправляет на /login', () => {
    renderApp('/profile');
    expect(screen.getByRole('heading', { level: 1, name: 'Вход' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Профиль' })).not.toBeInTheDocument();
  });

  it('авторизованный пользователь видит профиль', () => {
    loginAs();
    renderApp('/profile');
    expect(screen.getByRole('heading', { level: 1, name: 'Профиль' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Личные данные' })).toBeInTheDocument();
  });

  it('вложенные маршруты профиля работают через Outlet', async () => {
    const user = userEvent.setup();
    loginAs();
    renderApp('/profile');

    await user.click(screen.getByRole('link', { name: 'Мои заказы' }));
    expect(screen.getByRole('heading', { name: 'Мои заказы' })).toBeInTheDocument();
    expect(screen.getByText('У вас пока нет заказов')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Настройки' }));
    expect(screen.getByRole('heading', { name: 'Настройки' })).toBeInTheDocument();
  });

  it('избранное: товар добавляется и появляется на странице /favorites', async () => {
    const user = userEvent.setup();
    renderApp('/products');

    await user.click((await screen.findAllByRole('button', { name: 'Добавить в избранное' }))[0]);
    await user.click(screen.getByRole('link', { name: /Избранное/ }));

    expect(await screen.findByText('Fjallraven Backpack')).toBeInTheDocument();
    expect(screen.queryByText('Gold Plated Bracelet')).not.toBeInTheDocument();
  });
});
