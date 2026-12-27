import { useAuth } from '../../context/AuthContext.jsx';
import Card from '../../components/common/Card.jsx';

export default function ProfileInfo() {
  const { user } = useAuth();

  return (
    <Card>
      <h2>Личные данные</h2>
      <p>Логин: {user.username}</p>
      <p>Email: {user.email || '—'}</p>
      <p>Страна: {user.country || '—'}</p>
      {user.name && <p>Имя: {user.name}</p>}
    </Card>
  );
}
