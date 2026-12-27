import { useId } from 'react';

export default function Select({ label, options, error, ...rest }) {
  const id = useId();

  return (
    <div className="field">
      {label && <label htmlFor={id}>{label}</label>}
      <select id={id} aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined} {...rest}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={id + "-error"} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
