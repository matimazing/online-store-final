export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

// ---------- localStorage ----------
export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // хранилище недоступно — приложение продолжит работать без сохранения
  }
}

export const STORAGE_KEYS = {
  auth: 'store_auth',
  users: 'store_users',
  cart: 'store_cart',
  favorites: 'store_favorites',
  orders: 'store_orders',
};

// ---------- заказы ----------
export function getOrders(username) {
  return readStorage(STORAGE_KEYS.orders, []).filter((order) => order.username === username);
}

export function saveOrder(order) {
  const orders = readStorage(STORAGE_KEYS.orders, []);
  writeStorage(STORAGE_KEYS.orders, [order, ...orders]);
}

// ---------- каталог: фильтрация и сортировка ----------
export const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешёвые' },
  { value: 'price-desc', label: 'Сначала дорогие' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'title', label: 'По названию' },
];

export function filterAndSortProducts(products, { query = '', category = 'all', sort = 'default' }) {
  const q = query.trim().toLowerCase();
  const filtered = products.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      (!q || product.title.toLowerCase().includes(q))
  );

  const sorted = [...filtered];
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return filtered;
  }
}

// ---------- валидация форм ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (value) => EMAIL_RE.test(value);
