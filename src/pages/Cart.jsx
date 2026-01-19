import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      
      {/* LEFT SIDE - PRODUCTS */}
      <div className="cart-items">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="cart-card">
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>Rs {item.price.toLocaleString()}</p>

                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE - SUMMARY */}
      <div className="cart-summary">
        <h2>Order Summary</h2>

        <div className="summary-row">
          <span>Total Items</span>
          <span>{cartItems.length}</span>
        </div>

        <div className="summary-row">
          <span>Total Price</span>
          <span>Rs {totalPrice.toLocaleString()}</span>
        </div>

        <button className="checkout-btn">
          Proceed to Checkout
        </button>
      </div>

    </div>
  );
}

export default Cart;
