import { Link } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useProductActions from '../../hooks/useProductActions.js';
import { endpoints } from '../../services/api.js';
import DataState from '../../components/common/DataState.jsx';
import ProductList from '../../components/product/ProductList.jsx';

export default function HomePage() {
  const { data, loading, error, refetch } = useFetch(endpoints.featured(4));
  const actions = useProductActions();

  return (
    <section>
      <div className="hero card">
        <h1>Добро пожаловать в Online Store</h1>
        <p>Одежда, украшения и электроника — всё в одном месте.</p>
        <Link to="/products" className="btn btn-primary">
          Перейти в каталог
        </Link>
      </div>

      <h2>Популярные товары</h2>
      <DataState
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={!data || data.length === 0}
        emptyMessage="Товаров пока нет"
      >
        <ProductList products={data ?? []} {...actions} />
      </DataState>
    </section>
  );
}
