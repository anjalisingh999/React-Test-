import React from 'react'
import { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from "react-router-dom";

const UserDetails=()=>{
   let Users=[
    {id:1, name:"Jhon",age:30},{id:2, name:"vivek",age:16},{id:3, name:"Jnf",age:90},{id:4, name:"Jhon",age:30}
]
const{id}=useParams();
const[user,setUser] =useState(null)
console.log(setUser)
useEffect(()=>{
    let data=Users.filter((ele)=>{
       return ele.id===parseInt(id)})
      setUser(data)
     // setUser(Users.filter((user)=>user.id===parseInt(id))[0])
},[id])
if(user==null){
 return <p>no user is found</p>
}
//UseEffect works during Reloading, Mounting. during every rerender useeffect runs

    return(
       <div>
        <h1>Name:{user[0].name}</h1>
        <p>{id}</p>
        <p>{user[0].age}</p>
       </div> 
    )
}
export default UserDetails;