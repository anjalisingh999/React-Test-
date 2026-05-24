import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from "./App";
import Products from "./Product";
import ProductDetails from "./ProductDetails";

const router= createBrowserRouter([{

    path:'/',
    element:<App/>,
    children:[
        {
            path:"products/:category",
            element:<Product/>
        },
        {
            path:"Products/:id",
            element:<ProductDetails/>
        }
    ]
}
]);
export default router;