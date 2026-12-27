import { memo } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button.jsx';
import { formatPrice } from '../../utils/helpers.js';

const CartItem = memo(function CartItem({ item, onRemove, onQuantityChange }) {
  return (
    <li className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <Link to={`/products/${item.id}`}>{item.title}</Link>
        <p className="muted">{formatPrice(item.price)}</p>
      </div>
      <div className="row">
        <Button
          variant="secondary"
          aria-label="Уменьшить количество"
          disabled={item.quantity <= 1}
          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
        >
          −
        </Button>
        <span aria-label="Количество">{item.quantity}</span>
        <Button
          variant="secondary"
          aria-label="Увеличить количество"
          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
        >
          +
        </Button>
      </div>
      <strong>{formatPrice(item.price * item.quantity)}</strong>
      <Button variant="danger" onClick={() => onRemove(item.id)}>
        Удалить
      </Button>
    </li>
  );
});

export default CartItem;
