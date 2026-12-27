import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { cartReducer } from '../context/CartContext.jsx';
import { cartItem, products } from './fixtures.js';
import { loginAs, mockApi, renderApp } from './testUtils.jsx';

describe('Корзина (UI)', () => {
  it('добавляет товар в корзину со страницы товара', async () => {
    mockApi();
    const user = userEvent.setup();
    renderApp('/products/1');

    await user.click(await screen.findByRole('button', { name: 'В корзину' }));
    await user.click(screen.getByRole('link', { name: /Корзина/ }));

    expect(await screen.findByText('Fjallraven Backpack')).toBeInTheDocument();
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$109.95');
  });

  it('меняет количество и пересчитывает итог', async () => {
    mockApi();
    localStorage.setItem('store_cart', JSON.stringify([cartItem]));
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Увеличить количество' }));

    expect(screen.getByTestId('cart-total')).toHaveTextContent('$219.90');
  });

  it('удаляет товар из корзины', async () => {
    mockApi();
    localStorage.setItem('store_cart', JSON.stringify([cartItem]));
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(screen.getByText('Корзина пуста')).toBeInTheDocument();
    expect(screen.queryByText('Fjallraven Backpack')).not.toBeInTheDocument();
  });

  it('оформляет заказ и показывает его в профиле', async () => {
    mockApi();
    loginAs('mor_2314');
    localStorage.setItem('store_cart', JSON.stringify([cartItem]));
    const user = userEvent.setup();
    renderApp('/cart');

    await user.click(screen.getByRole('button', { name: 'Оформить заказ' }));

    expect(await screen.findByRole('heading', { name: 'Мои заказы' })).toBeInTheDocument();
    expect(screen.getByText(/Fjallraven Backpack × 1/)).toBeInTheDocument();
  });
});

describe('cartReducer', () => {
  it('ADD увеличивает количество существующего товара', () => {
    const state = { items: [cartItem] };
    const next = cartReducer(state, { type: 'ADD', payload: { product: products[0] } });
    expect(next.items).toHaveLength(1);
    expect(next.items[0].quantity).toBe(2);
  });

  it('SET_QUANTITY не позволяет сделать количество меньше 1', () => {
    const state = { items: [cartItem] };
    const next = cartReducer(state, { type: 'SET_QUANTITY', payload: { id: 1, quantity: 0 } });
    expect(next).toBe(state);
  });

  it('CLEAR очищает корзину', () => {
    const next = cartReducer({ items: [cartItem] }, { type: 'CLEAR' });
    expect(next.items).toEqual([]);
  });
});
