import { Link } from 'react-router-dom';

export default function Hero({ heading, subtitle, products }) {
  const jacket = products.find(product => product.id === 3);
  const backpack = products.find(product => product.id === 1);
  return (
    <section className="store-hero">
      <div className="store-hero__copy">
        <p className="eyebrow">СЕЗОН 01 / 2027</p>
        <h1>{heading}</h1>
        <p className="store-hero__subtitle">{subtitle}</p>
        <Link to="/products" className="btn btn-primary hero-link">Смотреть коллекцию <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="store-hero__visual" aria-hidden="true">
        {jacket && <img className="hero-jacket" src={jacket.image} alt="" />}
        {backpack && <img className="hero-bag" src={backpack.image} alt="" />}
        <span className="hero-edition">FORMA / EDITION 01</span>
        <span className="hero-caption">EVERYDAY ESSENTIALS</span>
      </div>
    </section>
  );
}
