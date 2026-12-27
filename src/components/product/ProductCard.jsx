import { memo } from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card.jsx';
import Button from '../common/Button.jsx';
import { formatPrice } from '../../utils/helpers.js';

// memo оправдан: карточек много, а страница перерисовывается при каждом вводе в поиск.
// Props (товар + стабильные колбэки из контекста) не меняются -> карточка не перерисовывается.
const ProductCard = memo(function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return (
    <Card className="product-card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <h3>
        <Link to={`/products/${product.id}`}>{product.title}</Link>
      </h3>
      <p className="muted">{product.category}</p>
      <div className="product-card__footer">
        <span className="price">{formatPrice(product.price)}</span>
        <div className="row">
          <Button
            variant="secondary"
            aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(product.id)}
          >
            {isFavorite ? '♥' : '♡'}
          </Button>
          <Button onClick={() => onAddToCart(product)}>В корзину</Button>
        </div>
      </div>
    </Card>
  );
});

export default ProductCard;
