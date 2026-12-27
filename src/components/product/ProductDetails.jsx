import Button from '../common/Button.jsx';
import { formatPrice } from '../../utils/helpers.js';

export default function ProductDetails({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return (
    <article className="product-details card">
      <img src={product.image} alt={product.title} />
      <div>
        <h1>{product.title}</h1>
        <p className="muted">
          {product.category} · рейтинг {product.rating?.rate} ({product.rating?.count})
        </p>
        <p>{product.description}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <div className="row">
          <Button onClick={() => onAddToCart(product)}>В корзину</Button>
          <Button variant="secondary" onClick={() => onToggleFavorite(product.id)}>
            {isFavorite ? 'Убрать из избранного' : 'В избранное'}
          </Button>
        </div>
      </div>
    </article>
  );
}
