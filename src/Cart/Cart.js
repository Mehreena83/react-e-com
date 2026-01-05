import React from "react";
import { useLocation } from "react-router-dom";
import { SiTicktick } from "react-icons/si";

function Cart() {
  const location = useLocation();
  const product = location.state?.product;
  return (
    <div style={{ textAlign: "center", padding: "20px" ,marginTop:"100px" }}>
      <h3>
        ADDED TO CART <SiTicktick size={25} style={{ color: "green" }} />
      </h3>
      {product ? (
        <div
          style={{
            border: "2px solid black",
            padding: "20px",
            margin: "20px auto",
            width: "300px",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "200px", height: "200px", objectFit: "contain" }}
          />
          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>
          <p>{product.category}</p>
        </div>
      ) : (
        <p>No products in cart</p>
      )}
    </div>
  );
}

export default Cart;
