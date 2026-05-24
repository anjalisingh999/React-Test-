import React from 'react'
import Navbar from './Navbar'
import{Outlet}from 'react-router-dom';

const App=()=>{
   
    return(
       <div>
        <Navbar/>
        <Outlet/>
        </div> 
    )
}
export default App;
//Outlet is variable to hold Children parts
// <Navbar/> is parent