import React, {useEffect, useState} from 'react'
import Contact from './Contact'
import Home from'./Home'
import About from './About'

// const App=()=>{
//     const[data,setData]=useState(null)

//     useEffect(()=>{  //useeffect helps to fetch alll data at once and it hlps usestate to render everything again and again
//         setTimeout(()=>{
//             setData('hello')
//         },5000)
//         }, [])


// if(data==null){
//       return<p>loading...</p>
// }
// return (
//     <div>
//         <h1>rendered Successfully</h1>
        
//     </div>
// );
// };
// export default App;


const App=()=>{
    const[page,setPage]=useState('');
     console.log(page)
      useEffect(()=>{  //useeffect helps to fetch alll data at once and it hlps usestate to render everything again and again
        setTimeout(()=>{
            setData('hello')
        },5000)
        }, [])


if(data==null){
      return<p>loading...</p>
}
 return(
    <div>
        <button onClick={()=>{
            setPage('Home')
        }}>Home</button>
          <button onClick={()=>{
            setPage('About')
        }}>About</button>
          <button onClick={()=>{
            setPage('Contact')
        }}>Contact</button>
        <div>
            {page=='Home'&& <Home Home={Home}/>}
             {page=='About'&& <About About={About}/>}
              {page=='Contact'&& <Contact Contact={Contact}/>}
        </div>
    </div>
 );
};
export default App;