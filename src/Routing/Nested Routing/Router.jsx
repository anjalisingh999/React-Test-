import { createBrowserRouter } from "react-router-dom";
import Home from "./Home"; //route-1
import About from "./About"; //route-2
import Contact from "./Contact"; //route-3
import App from './App.jsx'

// when you import something in react than 99% of time it used as  function just like usestate,useEffect, so CreateBrowserRouter will be called as function where you give routes as Arguments
//to keep mutiple routes in one function we can give array or object so we chosed array here, an their path will be kept in form of object

const routing =createBrowserRouter([
//router in not component here coz its not returing any html , so we cant render it in <strictmode> of mainn file
    {


        path:'/amazon',
        element:<App/>,
        children:[{
              index:true,
              element:<Home/>
        },
        {
              path:'about',
              element:<About/>
        },
        {
              path:'contact',
              element:<Contact/>
        }
    ]

    }
])
export default routing;