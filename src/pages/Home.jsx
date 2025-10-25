import React, { useContext, useEffect, useState } from "react";
import { getProducts } from "../services/api.js";
import { CartContext } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";
import Error from "../components/Error.jsx";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        setProducts(data);
        setFilteredProducts(data);

        // Set initial min-max based on product prices
        const prices = data.map(p => p.price);
        setMinPrice(Math.min(...prices));
        setMaxPrice(Math.max(...prices));
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(
      product => product.price >= minPrice && product.price <= maxPrice
    );
    setFilteredProducts(filtered);
  }, [minPrice, maxPrice, products]);

  if (loading) return <Loader />;
  if (error) return <Error />;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 flex flex-col items-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-purple-600 text-center mb-6">
        Our Products
      </h2>

      {/* Swipeable Range Slider */}
      <div className="flex flex-col items-center gap-2 mb-8 w-full max-w-md">
        <div className="flex justify-between w-full text-gray-700 font-semibold">
          <span>${minPrice}</span>
          <span>${maxPrice}</span>
        </div>
        <input
          type="range"
          min={Math.min(...products.map(p => p.price))}
          max={Math.max(...products.map(p => p.price))}
          value={minPrice}
          onChange={(e) => setMinPrice(Number(e.target.value))}
          className="w-full h-2 bg-gray-300 rounded-lg accent-purple-600"
        />
        <input
          type="range"
          min={Math.min(...products.map(p => p.price))}
          max={Math.max(...products.map(p => p.price))}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-2 bg-gray-300 rounded-lg accent-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 w-full max-w-7xl">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="bg-white shadow-lg rounded-2xl p-6 flex flex-col justify-between items-center text-center hover:shadow-2xl transition-all duration-300 h-full">
              <div className="flex-1 flex items-center justify-center">
                <img src={product.image} alt={product.title} className="w-40 h-40 object-contain mb-4" />
              </div>
              <div className="flex flex-col flex-grow justify-between w-full">
                <h3 className="text-base sm:text-lg font-semibold text-gray-700 mb-2 line-clamp-2">{product.title}</h3>
                <p className="text-green-600 font-bold text-lg mb-4">${product.price}</p>
                <button onClick={() => addToCart(product)} className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-all w-full">Add to Cart</button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No products found in this price range.</p>
        )}
      </div>
    </div>
  );
}
