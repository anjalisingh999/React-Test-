// import React, { useState } from "react";
// import { Outlet } from "react-router-dom";
// import Navbar from "./Navbar.jsx";
// import Products from "./Product.jsx";

const Layout = () => {
  const [cart,setCart]=useState([])
  const totalPrice=cart.reduce((total,product)=>total+ Product)
  return (
    <div>
      <Navbar cart={cart}/>
      <Outlet context={cart,setCart}/>
    </div>
  );
};

export default Layout;