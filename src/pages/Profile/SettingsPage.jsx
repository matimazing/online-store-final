import { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import useForm from '../../hooks/useForm.js';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';

const validate = (values) => (values.name.trim() ? {} : { name: 'Введите имя' });

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [saved, setSaved] = useState(false);

  const form = useForm({
    initialValues: { name: user.name || '' },
    validate,
    onSubmit: async (values) => {
      updateUser({ name: values.name.trim() });
      setSaved(true);
    },
  });

  return (
    <div>
      <h2>Настройки</h2>
      <form className="form card" onSubmit={form.handleSubmit} noValidate>
        <Input label="Имя" name="name" value={form.values.name} onChange={form.handleChange} error={form.errors.name} />
        <Button type="submit">Сохранить</Button>
        {saved && <p role="status">Сохранено</p>}
      </form>
    </div>
  );
}
