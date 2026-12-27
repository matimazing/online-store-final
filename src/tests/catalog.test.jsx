import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockApi, renderApp } from './testUtils.jsx';

describe('Каталог', () => {
  beforeEach(() => {
    mockApi();
  });

  it('открывает каталог и показывает товары из API', async () => {
    renderApp('/products');

    expect(screen.getByRole('status')).toHaveTextContent('Загрузка...');
    expect(await screen.findByText('Fjallraven Backpack')).toBeInTheDocument();
    expect(screen.getByText('Mens Casual T-Shirt')).toBeInTheDocument();
    expect(screen.getByText('Gold Plated Bracelet')).toBeInTheDocument();
  });

  it('ищет товар по названию (с debounce)', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Fjallraven Backpack');

    await user.type(screen.getByLabelText('Поиск'), 'Bracelet');

    await waitFor(() => expect(screen.queryByText('Fjallraven Backpack')).not.toBeInTheDocument(), {
      timeout: 2500,
    });
    expect(screen.getByText('Gold Plated Bracelet')).toBeInTheDocument();
  });

  it('показывает empty state, если ничего не найдено', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Fjallraven Backpack');

    await user.type(screen.getByLabelText('Поиск'), 'zzzzzz');

    expect(await screen.findByText('Товары не найдены', {}, { timeout: 2500 })).toBeInTheDocument();
  });

  it('фильтрует по категории и сортирует по цене', async () => {
    const user = userEvent.setup();
    renderApp('/products');
    await screen.findByText('Fjallraven Backpack');

    await user.selectOptions(screen.getByLabelText('Категория'), 'jewelery');
    expect(screen.queryByText('Fjallraven Backpack')).not.toBeInTheDocument();
    expect(screen.getByText('Gold Plated Bracelet')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Категория'), 'all');
    await user.selectOptions(screen.getByLabelText('Сортировка'), 'price-asc');
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['Mens Casual T-Shirt', 'Fjallraven Backpack', 'Gold Plated Bracelet']);
  });

  it('открывает страницу товара и возвращается кнопкой «Назад»', async () => {
    const user = userEvent.setup();
    renderApp('/products');

    await user.click(await screen.findByRole('link', { name: 'Fjallraven Backpack' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Fjallraven Backpack' })
    ).toBeInTheDocument();
    expect(screen.getByText(/everyday use/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Назад' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Каталог' })).toBeInTheDocument();
  });
});
