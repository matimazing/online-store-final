import { forwardRef, useId } from 'react';

// text / email / password / number ... и checkbox / radio (label рисуется справа)
const Input = forwardRef(function Input({ label, error, type = 'text', ...rest }, ref) {
  const id = useId();
  const isCheck = type === 'checkbox' || type === 'radio';

  return (
    <div className="field">
      {isCheck ? (
        <label className="check" htmlFor={id}>
          <input id={id} ref={ref} type={type} aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined} {...rest} />
          <span>{label}</span>
        </label>
      ) : (
        <>
          {label && <label htmlFor={id}>{label}</label>}
          <input id={id} ref={ref} type={type} aria-invalid={Boolean(error)} aria-describedby={error ? id + "-error" : undefined} {...rest} />
        </>
      )}
      {error && (
        <p id={id + "-error"} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
