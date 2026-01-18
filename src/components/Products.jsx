import { useState, useContext } from "react";
import HeroSlider from "./HeroSlider";
import products from "../data/products";
import CategorySection from "./CategorySection";
import ShopByPrice from "./ShopByPrice";
import { CartContext } from "../context/CartContext";

function Products() {
  const { addToCart, addToWishlist } = useContext(CartContext);
  const [range, setRange] = useState([0, 999999]);

  const filtered = products.filter(p => p.price >= range[0] && p.price <= range[1]);

  return (
    <>
      <HeroSlider />
      <CategorySection
        title="Latest Mobiles"
        products={filtered.filter(p => p.category === "mobiles")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />
      <CategorySection
        title="Laptops"
        products={filtered.filter(p => p.category === "laptops")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />
      <CategorySection
        title="Accessories"
        products={filtered.filter(p => p.category === "accessories")}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
      />
      <ShopByPrice setRange={setRange} />
    </>
  );
}

export default Products;
