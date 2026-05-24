import React from 'react'
import { Outlet } from "react-router-dom";
import Products from "./Product.jsx";
import {useState,useffect} from "react";
import { Link } from "react-router-dom";

const Navbar=({cart})=>{
    const [category, setCategory]=useState("All");
    useEffect(()=>{
        setCategory("All");
    },[])
   
    return(
       <div>
        <button>
             <button><Link to="/products/all">All</Link> </button>
             <Link to="/products/electronics">Gadgets & devices</Link>
        </button>
        <button> <Link to="/products/fashion">Apparel & fashion</Link></button>
        <button><Link to="/products/makeup">Home & office</Link></button>
         <button><Link to="/products/kitchen">Groceries & beverages</Link> </button>
          <button><Link to="/products/Sports">Fitness & outdoors</Link> </button>
         <button><Link to="/cart">Cart-{cart.length}</Link> </button>
       </div> 
    )
}
export default Navbar