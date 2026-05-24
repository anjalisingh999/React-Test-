import { Link } from "react-router-dom";


const Navbar = () => {
  return (
    <nav>
      <Link to="/products/all">All</Link> |{" "}
      <Link to="/products/kitchen">Kitchen</Link> |{" "}
      <Link to="/products/makeup">Makeup</Link> |{" "}
      <Link to="/products/fashion">Fashion</Link> |{" "}
      <Link to="/products/electronics">Electronics</Link>
    </nav>
  );
};

export default Navbar;