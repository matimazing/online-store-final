import { useLocation, useNavigate, useParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useProductActions from '../../hooks/useProductActions.js';
import { endpoints } from '../../services/api.js';
import Button from '../../components/common/Button.jsx';
import DataState from '../../components/common/DataState.jsx';
import ProductDetails from '../../components/product/ProductDetails.jsx';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data, loading, error, refetch } = useFetch(endpoints.product(id));
  const { favoriteSet, onAddToCart, onToggleFavorite } = useProductActions();

  // если страницу открыли по прямой ссылке, истории нет — идём в каталог
  function goBack() {
    if (location.key === 'default') navigate('/products');
    else navigate(-1);
  }

  return (
    <section>
      <Button variant="secondary" onClick={goBack}>
        Назад
      </Button>

      <DataState
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={!data || !data.id}
        emptyMessage="Товар не найден"
      >
        {data && (
          <ProductDetails
            product={data}
            isFavorite={favoriteSet.has(data.id)}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
          />
        )}
      </DataState>
    </section>
  );
}
