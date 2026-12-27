import { memo } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { formatPrice } from '../../utils/helpers.js';

const categoryNames = {
  "men's clothing": 'Мужская одежда',
  "women's clothing": 'Женская одежда',
  jewelery: 'Украшения',
  electronics: 'Электроника',
};

const ProductCard = memo(function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link to={'/products/' + product.id} aria-label={'Смотреть товар: ' + product.title}>
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
        <Button
          variant="secondary"
          className="favorite-icon"
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >{isFavorite ? '♥' : '♡'}</Button>
      </div>
      <h3><Link to={'/products/' + product.id}>{product.title}</Link></h3>
      <p className="muted">{categoryNames[product.category] || product.category}</p>
      <div className="product-card__footer">
        <span className="price">{formatPrice(product.price)}</span>
        <Button onClick={() => onAddToCart(product)}>В корзину</Button>
      </div>
    </article>
  );
});

export default ProductCard;
