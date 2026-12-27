import { useCallback, useState } from 'react';

/**
 * Общая логика controlled-форм (Login, Register, Settings):
 * values, errors, handleChange, handleSubmit (с валидацией), reset.
 * initialValues должен быть стабильным объектом (константа вне компонента).
 */
export default function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = useCallback((event) => {
    const { name, type, value, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
  }, []);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setSubmitError('');
  }, [initialValues]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch (err) {
      setSubmitError(err.message || 'Что-то пошло не так');
    } finally {
      setSubmitting(false);
    }
  };

  return { values, errors, submitError, submitting, handleChange, handleSubmit, reset };
}
