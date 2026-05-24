import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { signup, signin, logout } from './authslice.js'
import './SignUp.css';

const images = [
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600",
];

const randomImage = images[Math.floor(Math.random() * images.length)];

const SignUp = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [formdata, setformdata] = useState({
        email: "",
        password: "",
        username: ""
    })

    function handleChange(e) {
        setformdata({ ...formdata, [e.target.name]: e.target.value })
    }

    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        dispatch(signup(formdata))
        navigate('/login')
        console.log(formdata);
    }

    return (
        <div className="signup-page">
            <div className="signup-card">

                <div className="signup-image-wrapper">
                    <img src={randomImage} alt="signup visual" className="signup-image" />
                    <div className="signup-image-overlay">
                        <span className="signup-image-text">🎬 Join us today</span>
                    </div>
                </div>

                <div className="signup-form-section">
                    <h2 className="signup-title">Create Account</h2>
                    <p className="signup-subtitle">Sign up to get started</p>

                    <form action="" onSubmit={handleSubmit} className="signup-form">
                        <input onChange={handleChange} name="username" type="text" placeholder='username' required className="signup-input" />
                        <input onChange={handleChange} name="email" type="email" placeholder='Email' required className="signup-input" />

                        <div className="signup-password-wrapper">
                            <input onChange={handleChange} name="password" type={showPassword ? "text" : "password"} placeholder='Password' required className="signup-input" />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="signup-show-btn">
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        <button type="submit" className="signup-primary-btn">SignUP</button>
                        <p className="signup-switch-text">Already have an account ?</p>
                        <button type="button" onClick={() => navigate('/login')} className="signup-secondary-btn">Sign In</button>
                    </form>
                </div>

            </div>
        </div>
    )
}

export default SignUp;




// import React, {useState} from 'react';
// import {useNavigate} from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import { signup, signin,  logout }  from './authslice.js'
// import './SignUp.css';

// const SignUp=()=>{
//     const navigate= useNavigate()
//     const dispatch = useDispatch()
//     const [formdata, setformdata]=useState({
//         email:"",
//         password:"",
//         username:""

//     })
//     function handleChange(e){
//         setformdata(
//             {
//                 ...formdata,[e.target.name]:e.target.value
//             }
//         )

//     }
//      const [showPassword, setShowPassword]=useState(false);
//     function handleSubmit(e){
//         e.preventDefault();
//        dispatch(signup(formdata))
//        navigate('/login')
//         console.log(formdata);

//     }
//     return(
//         <div>
//             <form  action="" onSubmit={handleSubmit}>
//                  <input onChange={handleChange} name="username" type="text" placeholder='username' required/>
//                 <input onChange={handleChange} name="email" type="email" placeholder='Email' required/>
//                  <input onChange={handleChange} name="password"  type={showPassword?"text":"password"} placeholder='Password' required/>
//                  <button type="button" onClick={()=>{
//                     setShowPassword(!showPassword)
//                  }}>{showPassword?"Hide":"Show"}</button>
//                  <button type="submit" 
//                  >SignUP</button>
//                  <p>Already have an account ?</p>
//                  <button type="button" onClick={() => navigate('/login')}
//                  >Sign In</button>
//             </form>
//         </div>
//     )
// }

// export default SignUp;



