import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import useForm from '../../hooks/useForm.js';
import { isEmail } from '../../utils/helpers.js';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Button from '../common/Button.jsx';

const initialValues = {
  username: '',
  email: '',
  password: '',
  country: '',
  gender: 'male',
  agree: false,
};

const COUNTRIES = [
  { value: '', label: 'Выберите страну' },
  { value: 'KZ', label: 'Казахстан' },
  { value: 'RU', label: 'Россия' },
  { value: 'OTHER', label: 'Другая' },
];

function validate(values) {
  const errors = {};
  if (values.username.trim().length < 3) errors.username = 'Логин: минимум 3 символа';
  if (!isEmail(values.email)) errors.email = 'Введите корректный email';
  if (values.password.length < 6) errors.password = 'Пароль: минимум 6 символов';
  if (!values.country) errors.country = 'Выберите страну';
  if (!values.agree) errors.agree = 'Необходимо согласие с условиями';
  return errors;
}

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const form = useForm({
    initialValues,
    validate,
    onSubmit: async (values) => {
      await register(values);
      navigate('/profile', { replace: true, state: { notice: 'Вы успешно зарегистрировались!' } });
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
      />
      <Input
        label="Email"
        name="email"
        type="email"
        value={form.values.email}
        onChange={form.handleChange}
        error={form.errors.email}
      />
      <Input
        label="Пароль"
        name="password"
        type="password"
        value={form.values.password}
        onChange={form.handleChange}
        error={form.errors.password}
      />
      <Select
        label="Страна"
        name="country"
        options={COUNTRIES}
        value={form.values.country}
        onChange={form.handleChange}
        error={form.errors.country}
      />

      <fieldset>
        <legend>Пол</legend>
        <Input
          label="Мужской"
          type="radio"
          name="gender"
          value="male"
          checked={form.values.gender === 'male'}
          onChange={form.handleChange}
        />
        <Input
          label="Женский"
          type="radio"
          name="gender"
          value="female"
          checked={form.values.gender === 'female'}
          onChange={form.handleChange}
        />
      </fieldset>

      <Input
        label="Я согласен с условиями"
        type="checkbox"
        name="agree"
        checked={form.values.agree}
        onChange={form.handleChange}
        error={form.errors.agree}
      />

      {form.submitError && (
        <p className="error" role="alert">
          {form.submitError}
        </p>
      )}

      <div className="row">
        <Button type="submit" disabled={form.submitting}>
          Зарегистрироваться
        </Button>
        <Button variant="secondary" onClick={form.reset}>
          Сбросить
        </Button>
      </div>
    </form>
  );
}
