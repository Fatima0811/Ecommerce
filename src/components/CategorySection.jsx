import ProductCard from "./ProductCard";
import "./CategorySection.css";

function CategorySection({ title, products, addToCart, addToWishlist }) {
  return (
    <div  >
      <h2 className="category-title">{title}</h2>
      <div className="category-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            addToWishlist={addToWishlist}
          />
        ))}
      </div>
    </div>
  );
}

export default CategorySection;
