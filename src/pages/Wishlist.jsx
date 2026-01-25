import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css"; // reuse Cart CSS

function Wishlist() {
  const {
    wishlistItems,
    increaseWishlistQty,
    decreaseWishlistQty,
    removeFromWishlist
  } = useContext(CartContext);

  // Total price calculation
  const totalPrice = wishlistItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      {/* LEFT SIDE - Wishlist Items */}
      <div className="cart-items">
        <h1>Wishlist</h1>

        {wishlistItems.length === 0 ? (
          <p>Your wishlist is empty.</p>
        ) : (
          wishlistItems.map(item => (
            <div key={item.id} className="cart-card">
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>Rs {item.price.toLocaleString()}</p>

                {/* Quantity Controls */}
                <div className="qty-box">
                  <button onClick={() => decreaseWishlistQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseWishlistQty(item.id)}>+</button>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE - Wishlist Summary */}
      <div className="cart-summary">
        <h2>Wishlist Summary</h2>

        <div className="summary-row">
          <span>Total Items</span>
          <span>{wishlistItems.length}</span>
        </div>

        <div className="summary-row">
          <span>Total Price</span>
          <span>Rs {totalPrice.toLocaleString()}</span>
        </div>
      </div>

    </div>
  );
}

export default Wishlist;
