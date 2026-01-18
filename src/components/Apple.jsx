import { useContext } from "react";
import appleProducts from "../data/appleProducts";
import CategorySection from "../components/CategorySection";
import { CartContext } from "../context/CartContext";

function Apple() {
  const { addToCart, addToWishlist } = useContext(CartContext);

  return (
    <>
      <CategorySection
        title="iPhones"
        products={appleProducts.filter(p => p.category === "iphone")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />

      <CategorySection
        title="MacBooks"
        products={appleProducts.filter(p => p.category === "macbook")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />

      <CategorySection
        title="AirPods"
        products={appleProducts.filter(p => p.category === "airpods")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />
    </>
  );
}

export default Apple;
