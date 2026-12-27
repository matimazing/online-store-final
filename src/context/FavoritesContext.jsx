import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/helpers.js';

const FavoritesContext = createContext(null);

// В избранном храним только id — данные товара берём из API (без дублирования информации)
export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => readStorage(STORAGE_KEYS.favorites, []));

  useEffect(() => {
    writeStorage(STORAGE_KEYS.favorites, favoriteIds);
  }, [favoriteIds]);

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const value = useMemo(() => ({ favoriteIds, toggleFavorite }), [favoriteIds, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites нужно вызывать внутри <FavoritesProvider>');
  return context;
}
