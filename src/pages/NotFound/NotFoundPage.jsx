import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section>
      <h1>Страница не найдена</h1>
      <p>Такой страницы не существует.</p>
      <Link to="/">На главную</Link>
    </section>
  );
}
