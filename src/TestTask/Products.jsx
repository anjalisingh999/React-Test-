
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { products } from "./data";

const Products = () => {
  const { category } = useParams();
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    if (category === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter(p => p.category === category));
    }
  }, [category]);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        {category.toUpperCase()} PRODUCTS
      </h2>

  
      <div className="products-container"> 
        {filtered.map((p) => (
          <div className="product-card" key={p.id}>
            <Link to={`/product/${p.id}`}>
              <h3>{p.name}</h3>
              <img src={p.image} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

 //$ is for writing variable inside string 
 //<div className="products-container"> Used for CSS grid or layout, Controls how products appear (row-wise)
 //filtered.map((p) => (
  //filtered = array of products (after filtering), .map(): Runs once for each product . Creates UI for each item