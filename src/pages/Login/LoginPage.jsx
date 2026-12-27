import { Link } from 'react-router-dom';
import LoginForm from '../../components/forms/LoginForm.jsx';

export default function LoginPage() {
  return (
    <section>
      <h1>Вход</h1>
      <p className="muted">Тестовый пользователь: mor_2314 / 83r5^_</p>
      <p className="muted">Demo only. Do not use a real password.</p>
      <LoginForm />
      <p>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </section>
  );
}
