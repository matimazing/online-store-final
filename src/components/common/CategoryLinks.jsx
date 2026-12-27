import { Link } from 'react-router-dom';

const categories = [
  ['Все товары', 'all'],
  ['Мужская одежда', "men's clothing"],
  ['Женская одежда', "women's clothing"],
  ['Украшения', 'jewelery'],
  ['Электроника', 'electronics'],
];

export default function CategoryLinks({ active = 'all' }) {
  return (
    <nav className="category-links" aria-label="Категории товаров">
      {categories.map(([label, value]) => (
        <Link
          key={value}
          to={value === 'all' ? '/products' : '/products?category=' + encodeURIComponent(value)}
          className={active === value ? 'category-pill active' : 'category-pill'}
          aria-current={active === value ? 'page' : undefined}
        >{label}</Link>
      ))}
    </nav>
  );
}
