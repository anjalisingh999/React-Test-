import React,{useState, useEffect} from 'react'
//import './TodoApp.css';
import Input from './Input'
import List from './List'
const TodoApp = () => {
  const[text,setText]=useState('') 
  
  //const[todos,setTodos]=useState([]) //before we used this line - saving todo data in empty array, this useState clear the data everytime page refreshes so its not saving once given data anywhere ...so to solve this issue we will use local storage to save the data that evrytime page refreshes data fetch from old usestate

 const[todos, setTodos]=useState(()=>{
  let savedTodos= JSON.parse(localStorage.getItem('todos')); //Parse is to take out data from local storage to UI
  return savedTodos?savedTodos:[]; //Ternary Operator
})
  const[editId,setEditId]=useState(null)
  //Now lets store Todos to local storage
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos)) //JSON.stringify converts all todo data to string to store in local storage
  },[])
  
  return (
    <div>
      <Input text={text} setText={setText} setTodos={setTodos} todos={todos} editId={editId}  setEditId={setEditId} >
      </Input>
      <List todos={todos} setTodos={setTodos} setEditId={setEditId} setText={setText}    ></List>
      <h1>List Count={todos.length}</h1>
    </div>
  )
}

export default TodoApp
//text settext, todos, settodos etc all these  are states 
//usestate are hooks
//how const value are updating, when in real "const" are unchangable ?