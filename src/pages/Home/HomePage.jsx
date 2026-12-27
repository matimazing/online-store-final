import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import useFetch from '../../hooks/useFetch.js';
import useProductActions from '../../hooks/useProductActions.js';
import { endpoints } from '../../services/api.js';
import DataState from '../../components/common/DataState.jsx';
import ProductList from '../../components/product/ProductList.jsx';
import Hero from '../../components/common/Hero.jsx';
import CategoryLinks from '../../components/common/CategoryLinks.jsx';

export default function HomePage() {
  const { data, loading, error, refetch } = useFetch(endpoints.products);
  const actions = useProductActions();
  const products = data ?? [];
  const featured = useMemo(() => {
    const list = data ?? [];
    const selected = [3, 1, 16, 4].map(id => list.find(product => product.id === id)).filter(Boolean);
    return [...selected, ...list.filter(product => !selected.some(item => item.id === product.id))].slice(0, 4);
  }, [data]);

  return (
    <>
      <Hero heading={<>Новый сезон.<br />Твой стиль.</>} subtitle="Продуманные вещи для каждого дня. Простые формы, спокойные оттенки и свобода быть собой." products={products} />
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h2>Избранное сезона</h2>
            <p className="muted">Вещи, к которым хочется возвращаться</p>
          </div>
          <Link className="text-link" to="/products">Весь каталог ↗</Link>
        </div>
        <CategoryLinks />
        <DataState loading={loading} error={error} onRetry={refetch} isEmpty={featured.length === 0} emptyMessage="Товаров пока нет">
          <ProductList products={featured} {...actions} />
        </DataState>
      </section>
    </>
  );
}
