import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import Products from "./Products";
import ProductDetails from "./ProductDetails";

const routing = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "products/:category",
         element: <Products /> },
      { path: "product/:id", 
        element: <ProductDetails /> }
    ]
  }
]);

export default routing;