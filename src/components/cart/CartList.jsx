import CartItem from './CartItem.jsx';

export default function CartList({ items, onRemove, onQuantityChange }) {
  return (
    <ul className="cart-list">
      {items.map((item) => (
        <CartItem key={item.id} item={item} onRemove={onRemove} onQuantityChange={onQuantityChange} />
      ))}
    </ul>
  );
}
