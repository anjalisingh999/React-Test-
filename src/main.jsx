import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";

// import './index.css'
// import App from './Conditional Rendering/App.jsx'
//import App1 from './Counter/App1.jsx'
//import mytryapp from './myTry/myTryapp.jsx'
//import App2 from './Useeffect/App2.jsx'
//import EcomApp2 from './Ecommerce/EcomApp2.jsx'
//import App from './Todos of diff methods/ContextApi method/TodoApp.jsx'
//import App from './useReducer/App.jsx'
//import App from './Context & Reducer/App.jsx'
import{RouterProvider}from 'react-router-dom';
//import routing from './NestedRouting/Router.jsx' //our router is not multiple object file so there is no need  for destructing so we will not use <strictMode>
// import router from './Routing/Ecomm Routing/Router.jsx'
import router from './Toolkit/Account signup/components/router.jsx'

 //import App from './useReducer/App.jsx'
 import {Provider} from 'react-redux';
 import store from './Toolkit/Account signup/components/store.js'
//  import store from './Toolkit/Todo/store.js'
//  import App from './Toolkit/Todo/App.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <TodoApp /> calling the component from app.jsx */}
    {/* <App></App> */}
    {/* <App1></App1> */}
    {/* <App2></App2> */}
    <Provider store={store}>
    <RouterProvider router={router}/>
    </Provider>
    {/* <EcomApp2></EcomApp2> */}
  
    
  </StrictMode>,
)
{/* <RouterProvider router={routing} /> is the core component that activates your routing system in a React app. */}