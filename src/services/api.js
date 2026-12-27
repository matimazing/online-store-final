// Все обращения к fakestoreapi находятся здесь, компоненты про fetch ничего не знают.
export const API_URL = 'https://fakestoreapi.com';

export const endpoints = {
  products: '/products',
  product: (id) => `/products/${id}`,
  featured: (limit = 4) => `/products?limit=${limit}`,
};

export async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new Error('Не удалось подключиться к серверу. Проверьте интернет.');
  }

  if (!response.ok) {
    const error = new Error(`Ошибка сервера: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  try {
    return await response.json();
  } catch {
    // fakestoreapi на несуществующий id отвечает пустым телом
    return null;
  }
}

function postJson(path, body) {
  return request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export const loginRequest = (username, password) =>
  postJson('/auth/login', { username, password });

export const registerRequest = (data) => postJson('/users', data);
