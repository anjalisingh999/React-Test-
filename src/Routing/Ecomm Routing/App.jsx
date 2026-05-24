import React from 'react';
import Products from "./Product";
import { Outlet } from 'react-router-dom';
import ProductDetails from "./ProductDetails";
import {useState} from "react";

const App=()=>{
    const[cart, setCart]=useState([])
return(
    <div>;
        <Navbar cart={cart}/>
        <Outlet context={{cart,add,remove,total}}/>
    </div>
)
}