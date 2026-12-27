import { Link } from 'react-router-dom';
import RegisterForm from '../../components/forms/RegisterForm.jsx';

export default function RegisterPage() {
  return (
    <section>
      <h1>Регистрация</h1>
      <RegisterForm />
      <p>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </section>
  );
}
