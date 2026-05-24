import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {signup, signin, logout} from './authslice.js'
import './Login.css';

const images = [
  "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=600",
  "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=600",
  "https://images.unsplash.com/photo-1568111561564-08726a1563e1?w=600",
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600",
];

const randomImage = images[Math.floor(Math.random() * images.length)];

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const auths = useSelector((state) => state.authentication.users);
    const [formdata, setformdata] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    function handleChange(e) {
        setformdata({ ...formdata, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault();
        const user = auths.find(
            (u) => u.email === formdata.email && u.password === formdata.password
        );
        if (user) {
            dispatch(signin(formdata));
            navigate('/dashboard');
        } else {
            alert("Invalid Credentials");
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-form-section">
                    <h2 className="login-title">Welcome Back</h2>
                    <p className="login-subtitle">Sign in to your account</p>

                    <form action="" onSubmit={handleSubmit} className="login-form">
                        <input onChange={handleChange} name="email" type="email" placeholder='Email' required className="login-input" />

                        <div className="login-password-wrapper">
                            <input onChange={handleChange} name="password" type={showPassword ? "text" : "password"} placeholder='Password' required className="login-input" />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="login-show-btn">
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        <button type="submit" className="login-primary-btn">login</button>
                    </form>
                </div>

                <div className="login-image-wrapper">
                    <img src={randomImage} alt="login visual" className="login-image" />
                    <div className="login-image-overlay">
                        <span className="login-image-text">🎥 Welcome back</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Login;




// import React, {useState} from 'react';
// import {useNavigate} from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import {signup, signin, logout} from './authslice.js'
// import './Login.css';
// const Login=()=>{
//      const navigate= useNavigate();
//      const dispatch = useDispatch();
//       const  auths = useSelector((state) => state.authentication.users);
//     const [formdata, setformdata]=useState({
//         email:"",
//         password:""

//     })
//     function handleChange(e){
//         setformdata(
//             {
//                 ...formdata,[e.target.name]:e.target.value
//             }
//         )

//     }
//      const [showPassword, setShowPassword]=useState(false);
//      function handleSubmit(e) {
//   e.preventDefault();

//   const user = auths.find(
//     (u) =>
//       u.email === formdata.email &&
//       u.password === formdata.password
//   );

//   if (user) {
//     dispatch(signin(formdata));
//     navigate('/dashboard');
//   } else {
//     alert("Invalid Credentials");
//   }
// }
    
//     return(
//         <div>
//             <form action="" onSubmit={handleSubmit}>
//                 <input onChange={handleChange} name="email" type="email" placeholder='Email' required/>
//                  <input onChange={handleChange} name="password"  type={showPassword?"text":"password"} placeholder='Password' required/>
//                  <button type="button" onClick={()=>{
//                     setShowPassword(!showPassword)
//                  }}>{showPassword?"Hide":"Show"}</button>
//                  <button type="submit" 
//                  >login</button>
                 
//             </form>
//         </div>
//     )
// }
// export default Login;