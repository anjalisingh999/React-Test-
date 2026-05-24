import { useParams } from "react-router-dom";
import { products } from "./data";

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} width="150" />
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <p>Brand: {product.brand}</p>
    </div>
  );
};

export default ProductDetails;