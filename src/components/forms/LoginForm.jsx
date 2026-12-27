import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import useForm from '../../hooks/useForm.js';
import Input from '../common/Input.jsx';
import Button from '../common/Button.jsx';

const initialValues = { username: '', password: '' };

function validate(values) {
  const errors = {};
  if (!values.username.trim()) errors.username = 'Введите логин';
  if (!values.password) errors.password = 'Введите пароль';
  return errors;
}

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm({
    initialValues,
    validate,
    onSubmit: async (values) => {
      await login(values);
      navigate(location.state?.from || '/profile', { replace: true, state: { notice: 'Вы успешно вошли!' } });
    },
  });

  return (
    <form className="form card" onSubmit={form.handleSubmit} noValidate>
      <Input
        label="Логин"
        name="username"
        value={form.values.username}
        onChange={form.handleChange}
        error={form.errors.username}
        autoComplete="username"
      />
      <Input
        label="Пароль"
        name="password"
        type={showPassword ? 'text' : 'password'}
        value={form.values.password}
        onChange={form.handleChange}
        error={form.errors.password}
        autoComplete="current-password"
      />
      <Input
        label="Показать пароль"
        type="checkbox"
        checked={showPassword}
        onChange={(e) => setShowPassword(e.target.checked)}
      />

      {form.submitError && (
        <p className="error" role="alert">
          {form.submitError}
        </p>
      )}

      <div className="row">
        <Button type="submit" disabled={form.submitting}>
          Войти
        </Button>
        <Button variant="secondary" onClick={form.reset}>
          Сбросить
        </Button>
      </div>
    </form>
  );
}
