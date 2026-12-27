# Online Store — SFT6311 Front-end Development

Live demo: https://matimazing.github.io/online-store-final/

React 18, Vite, React Router 6, Context API, Fetch API, CSS, Vitest, React Testing Library.

API: https://fakestoreapi.com

FORMA is a responsive standalone fashion-led online shop. Features: search, category filters and sorting in URL, cart, favorites, mock auth, protected profile, registration with client validation, persistent light/dark theme, dynamic page titles, accessible loading/empty/error states.

BrowserRouter requires SPA fallback to index.html on hosting. Local Vite dev/preview configure it automatically. Authentication is a classroom demo, not production security: do not use a real password.

```
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Страницы
`/` · `/products` · `/products/:id` · `/favorites` · `/cart` · `/profile` (защищена) · `/profile/orders` · `/profile/settings` · `/login` · `/register` · `/404`

## Вход
- Тестовый пользователь fakestoreapi: **mor_2314** / **83r5^_**
- Либо зарегистрируйтесь на `/register` (fakestoreapi не сохраняет новых пользователей, поэтому
  зарегистрированный аккаунт хранится локально в localStorage и сразу входит в систему).

## Структура
```
src/
├── components/ common (Button, Input, Select, Modal, Card, Loader, ErrorMessage, EmptyState, DataState)
│               layout (Header, Footer, MainLayout) · product · cart · forms
├── pages/      Home · Products · ProductDetails · Favorites · Cart · Profile · Login · Register · NotFound
├── hooks/      useFetch · useDebounce · useForm · useProductActions
├── context/    AuthContext · CartContext · FavoritesContext
├── services/   api.js          (все запросы к fakestoreapi)
├── utils/      helpers.js      (форматирование, сортировка/фильтр, localStorage, заказы)
├── routes/     AppRoutes · ProtectedRoute
└── tests/      сценарии на Vitest + React Testing Library
```

## FORMA storefront

FORMA is the primary project. It retains the existing React contexts, form logic, API, cart and routes. The original online store is preserved in the online-store-original branch.
