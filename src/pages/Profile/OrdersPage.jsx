import { useAuth } from '../../context/AuthContext.jsx';
import { formatPrice, getOrders } from '../../utils/helpers.js';
import Card from '../../components/common/Card.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function OrdersPage() {
  const { user } = useAuth();
  const orders = getOrders(user.username);

  return (
    <div>
      <h2>Мои заказы</h2>
      {orders.length === 0 ? (
        <EmptyState message="У вас пока нет заказов" />
      ) : (
        orders.map((order) => (
          <Card key={order.id} className="order">
            <strong>Заказ от {new Date(order.date).toLocaleString('ru-RU')}</strong>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.title} × {item.quantity}
                </li>
              ))}
            </ul>
            <p className="price">Итого: {formatPrice(order.total)}</p>
          </Card>
        ))
      )}
    </div>
  );
}
