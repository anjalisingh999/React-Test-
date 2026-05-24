//Useeffect- is Hook which handle the fetching of data everytime Re-rendering (state change or Prop Change) happens, it handle to fetch all data at once , not everytime page re-renders

//UseEffect is like Higher Order Component coz its taking other variable as a Callback

import React,{useState, useEffect} from 'react'  //{useState, useEffect} THIS IS TOO DESTRUCTURE these two from heavy data
const App2=()=>{
                                                       
    const [count, setCount]=useState(0);
    const [count1, setCount1]=useState(0);

    async function fetching(){
        let data = await fetch('https://randomuser.me/api/');
        let fData= await data.json();
        console.log(fData)
    }  //fetching is Async Await function , which we will fetch using uSEEFFECT
    useEffect(()=>{
        fetching()
    }, [count,count1]) //Empty Array Dependency


    // useEffect(()=>{
    //     fetching()
    // }, [count]) //useState change dependency, This dependency mostly Used during Unique Id product fetching 
return (
    <div>
        <h1>This Is App</h1>
        <button onClick={()=>{
            setCount(count+1)
        }}>+</button>
        <span>{count}</span>
        
        <div>
        <button onClick={()=>{
            setCount1(count1-1)
        }}>-</button>
        <span>{count1}</span>
        
    </div>
    </div>
)
}
export default App2

