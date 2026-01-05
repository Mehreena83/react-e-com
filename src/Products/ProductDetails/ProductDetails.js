import React from "react";
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import styles from "../ProductDetails/ProductDetails.module.css";
import { IoMdArrowRoundBack } from "react-icons/io";
function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const product = location.state.p;
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "20px",marginTop:"100px" }}>
      <h2><b>PRODUCT DETAILS</b></h2>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "200px", height: "200px", objectFit: "contain" }}
      />
      <h3><b>{product.title}</b></h3>
      <p>
        <b>ID:</b> {id}
      </p>
      <p>
        <b>Price:</b> ₹{product.price}
      </p>
      <p>
        <b>Category:</b> {product.category}
      </p>
      <p>
        <b>Description:</b> {product.description}
      </p>
      <p>
        <b>Rating:</b> ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>
      <button onClick={() => navigate(-1)} className={styles.back}>
        <IoMdArrowRoundBack size={25} />
      </button>
      <Link to="/cart" state={{ product }}>
        <button className={styles.btn}>ADD TO CART</button>
      </Link>
    </div>
  );
}

export default ProductDetails;
