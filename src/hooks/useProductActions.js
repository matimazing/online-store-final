import { useMemo } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

export default function useProductActions() {
  const { addItem } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  return { favoriteSet, onAddToCart: addItem, onToggleFavorite: toggleFavorite };
}
