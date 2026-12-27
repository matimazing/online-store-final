import { memo } from 'react';
import ProductCard from './ProductCard.jsx';

const ProductList = memo(function ProductList({ products, favoriteSet, onAddToCart, onToggleFavorite }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteSet.has(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
});

export default ProductList;
