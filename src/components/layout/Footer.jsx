import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" className="logo">FORMA<span>.</span></Link>
        <p>© FORMA 2027 · Каталог на базе FakeStore API</p>
        <nav aria-label="Навигация в подвале">
          <Link to="/products">Все товары</Link>
          <Link to="/favorites">Сохранённые товары</Link>
          <Link to="/cart">Мои покупки</Link>
        </nav>
      </div>
    </footer>
  );
}
