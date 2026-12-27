import { useMemo } from 'react';
import useFetch from '../../hooks/useFetch.js';
import useProductActions from '../../hooks/useProductActions.js';
import { useFavorites } from '../../context/FavoritesContext.jsx';
import { endpoints } from '../../services/api.js';
import DataState from '../../components/common/DataState.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ProductList from '../../components/product/ProductList.jsx';

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const hasFavorites = favoriteIds.length > 0;

  // если избранного нет, запрос не нужен (path = null)
  const { data, loading, error, refetch } = useFetch(hasFavorites ? endpoints.products : null);
  const actions = useProductActions();

  const favoriteProducts = useMemo(
    () => (data ?? []).filter((product) => favoriteIds.includes(product.id)),
    [data, favoriteIds]
  );

  return (
    <section>
      <h1>Избранное</h1>
      {!hasFavorites ? (
        <EmptyState message="В избранном пока ничего нет" />
      ) : (
        <DataState
          loading={loading}
          error={error}
          onRetry={refetch}
          isEmpty={favoriteProducts.length === 0}
          emptyMessage="В избранном пока ничего нет"
        >
          <ProductList products={favoriteProducts} {...actions} />
        </DataState>
      )}
    </section>
  );
}
