import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import App from '../App.jsx';
import { API_URL } from '../services/api.js';
import { products } from './fixtures.js';

const ok = (data) => ({ ok: true, status: 200, json: async () => data });
const notFound = () => ({ ok: false, status: 404, json: async () => ({}) });

// подменяем fetch: тесты не ходят в настоящий fakestoreapi
export function mockApi() {
  const fetchMock = vi.fn(async (url, options = {}) => {
    const path = String(url).replace(API_URL, '');
    const method = options.method || 'GET';

    if (method === 'POST' && path === '/auth/login') return ok({ token: 'test-token' });
    if (method === 'POST' && path === '/users') return ok({ id: 11 });
    if (path === '/products') return ok(products);
    if (path.startsWith('/products?limit=')) return ok(products);

    const match = path.match(/^\/products\/(\d+)$/);
    if (match) {
      const product = products.find((p) => p.id === Number(match[1]));
      return product ? ok(product) : notFound();
    }
    return notFound();
  });

  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );
}

export function loginAs(username = 'mor_2314') {
  localStorage.setItem('store_auth', JSON.stringify({ username }));
}
