import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Login from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import  SignUp from "./Signup.jsx";
import MovieDetail from "./MovieDetail.jsx";  // ← add this line
const router= createBrowserRouter([

        {
            path:'/',
            element:<SignUp/>
        },
        {
            path:"/login",
            element:<Login/>
        },
        {
            path:"/dashboard",
            element:<Dashboard/>
        },
       {
          path: '/movie/:id',
          element: <MovieDetail />
       }
  
    ]

);
export default router;