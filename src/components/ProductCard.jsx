import "./ProductCard.css";

function ProductCard({ product, addToCart, addToWishlist }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h4>{product.name}</h4>
      <p>Rs {product.price.toLocaleString()}</p>

      <div className="product-buttons">
        <button onClick={() => addToCart(product)} className="cart-btn">Add to Cart</button>
        <button onClick={() => addToWishlist(product)} className="wishlist-btn">Add to Wishlist</button>
      </div>
    </div>
  );
}

export default ProductCard;
