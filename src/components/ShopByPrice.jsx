function ShopByPrice({ setRange }) {
  return (
    <div className="price-filter">
      <h3>Shop By Price</h3>

      <div className="price-buttons">
        <button onClick={() => setRange([0,15000])}>Below Rs 15,000</button>
        <button onClick={() => setRange([15000,25000])}>Rs 15,000 - 25,000</button>
        <button onClick={() => setRange([25000,40000])}>Rs 25,000 - 40,000</button>
        <button onClick={() => setRange([40000,60000])}>Rs 40,000 - 60,000</button>
        <button onClick={() => setRange([60000,100000])}>Rs 60,000 - 1 Lac</button>
        <button onClick={() => setRange([0,999999])}>View All</button>
      </div>
    </div>
  );
}

export default ShopByPrice;
