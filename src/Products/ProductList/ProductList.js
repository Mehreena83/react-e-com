import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "../ProductList/ProductList.module.css";
function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className={styles.container}>
      {products.map((p) => (
        <div key={p.id} className={styles.card}>
          <img className={styles.img} src={p.image} alt={p.title} />
          <h3>{p.title.slice(0, 20)}...</h3>
          <p>₹ {p.price}</p>
          <p>{p.category}</p>
          <p>
            ⭐ {p.rating.rate} | ({p.rating.count})
          </p>
          <p>{p.description.slice(0, 50)}...</p>
          <Link to={`/product/${p.id}`} state={{ p }}>
            <button className={styles.btn}>DETAILS</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
