import React  from 'react'
import Child from './Child.jsx'

const Parent = () => {
    let ans;
    function getData(Data){
        ans=Data
        console.log(ans)
    }
  return ( 
    <div>
        <h1>This is Parent</h1>
      <Child name="jhon" a={getData}></Child>
    </div>
  )
}

export default Parent
