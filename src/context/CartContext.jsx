import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  // ADD TO CART (with quantity)
  const addToCart = (product) => {
    const existing = cartItems.find(item => item.id === product.id);

    if (existing) {
      setCartItems(
        cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // INCREASE
  const increaseQty = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // DECREASE
  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // DELETE
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const addToWishlist = (product) => {
  const existing = wishlistItems.find(item => item.id === product.id);

  if (existing) {
    setWishlistItems(
      wishlistItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setWishlistItems([...wishlistItems, { ...product, quantity: 1 }]);
  }
};

// INCREASE WISHLIST QTY
const increaseWishlistQty = (id) => {
  setWishlistItems(
    wishlistItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    )
  );
};

// DECREASE WISHLIST QTY
const decreaseWishlistQty = (id) => {
  setWishlistItems(
    wishlistItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
  );
};
  const removeFromWishlist = (id) => {
  setWishlistItems(wishlistItems.filter(item => item.id !== id));
};

  
  return (
    <CartContext.Provider
      value={{
        cartItems,
        wishlistItems,
        addToCart,
        addToWishlist,
        increaseQty,
        decreaseQty,
        removeFromCart,
         removeFromWishlist,
    increaseWishlistQty,
    decreaseWishlistQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;