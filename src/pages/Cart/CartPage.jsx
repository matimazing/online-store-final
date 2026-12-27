import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice, saveOrder } from '../../utils/helpers.js';
import Button from '../../components/common/Button.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import Modal from '../../components/common/Modal.jsx';
import CartList from '../../components/cart/CartList.jsx';

export default function CartPage() {
  const { items, totalPrice, removeItem, setQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleCheckout() {
    if (!user) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    saveOrder({
      id: Date.now(),
      username: user.username,
      date: new Date().toISOString(),
      items,
      total: totalPrice,
    });
    clearCart();
    navigate('/profile/orders');
  }

  if (items.length === 0) {
    return (
      <section>
        <h1>Корзина</h1>
        <EmptyState message="Корзина пуста" />
      </section>
    );
  }

  return (
    <section>
      <h1>Корзина</h1>
      <CartList items={items} onRemove={removeItem} onQuantityChange={setQuantity} />

      <div className="cart-summary">
        <strong data-testid="cart-total">Итого: {formatPrice(totalPrice)}</strong>
        <div className="row">
          <Button variant="secondary" onClick={() => setConfirmOpen(true)}>
            Очистить корзину
          </Button>
          <Button onClick={handleCheckout}>Оформить заказ</Button>
        </div>
      </div>

      <Modal isOpen={confirmOpen} title="Очистить корзину?" onClose={() => setConfirmOpen(false)}>
        <p>Все товары будут удалены из корзины.</p>
        <div className="modal__actions">
          <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
            Отмена
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              clearCart();
              setConfirmOpen(false);
            }}
          >
            Да, очистить
          </Button>
        </div>
      </Modal>
    </section>
  );
}
