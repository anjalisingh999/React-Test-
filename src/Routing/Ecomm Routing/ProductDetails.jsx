import React from "react";
import product from "./data";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();

  const filteredProduct = Products.filter((item) => item.id === Number(id));
  const product = filteredProduct[0];

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div className="Product-details-container">
      <img src={product.img} alt={product.name} />
      <div className="Product-details-info">
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p>Price: ₹{product.price}</p>
        <Link
          to="/products/ALL"
          style={{ textDecoration: "none", color: "white" }}
        >
          {" "}
          <button>⬅ Back to Home</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;