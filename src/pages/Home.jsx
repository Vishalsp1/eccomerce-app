import React, { useEffect, useState } from "react";
import "./home.css"; // custom css

import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`https://dummyjson.com/products?limit=10&skip=${(page - 1) * 10}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, [page]);

  return (
    <div className="home-container">
      <h2 className="page-title">🛍️ Products</h2>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.thumbnail} alt={p.title} className="product-img" />
            <h4 className="product-title">{p.title}</h4>
            <p className="product-price">${p.price}</p>
            <button onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="page-btn"
        >
          ⬅ Prev
        </button>
        <span className="page-info">Page {page}</span>
        <button onClick={() => setPage(page + 1)} className="page-btn">
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default Home;
