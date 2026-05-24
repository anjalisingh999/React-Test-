import React from 'react'
// import './TodoApp.css';

const Input = ({text,setText,setTodos,todos, editId,setEditId}) => {
    // console.log(text)
  return (
    <div>
      
        <input value={text} type="text" onChange={(e)=>{  //e is event-object
            setText(e.target.value) 
        }} //This Input will get empty after adding text becoz of Value={text}, this empty the input bar after adding element in todos
        onKeyDown={(e)=>{
          if (text.trim()==''){
            return;
          }
          if(e.key=="Enter"){
            if(editId === null){
              if(text.trim()!==""){
                setTodos([...todos,{id:Date.now(),value:text}]) ;
                setText("");
              }
            }
            else{
              let updatedTodos=todos.map((todo)=>{
                return todo.id===editId?{...todo,value:text}:todo;
              })
              setTodos(updatedTodos);
              setText("");
              setEditId(null);
            }
          }
        }} />
       
        
        <button onClick={()=>{
        if (text.trim() === '') return;

        if (!editId) {
          setTodos([...todos, { id: Date.now(), value: text }]);
        } else {
        const updatedTodos = todos.map((ele) =>
           ele.id === editId ? { ...ele, value: text } : ele
         );
        setTodos(updatedTodos);
        setEditId(null);
      }

  setText("");
}}>
  Add
</button>

      
    </div>
  )
}

export default Input

// useState("") → stores input value
// onChange={handleChange} → runs function on typing
// event.target.value → gets current input value
// setName(...) → updates state → UI re-renders
//Spread Operator , to copy array and object , it does Shallow copy not deep Copy
            //Date.now() is given as ID becoz Date now count current time in mili seconds , and they an never be same , its perfect unique id
 //OnKeyDown is buit in function to use any Key as Enter the value
 //onChange” is an Event handler that triggers whenever the value of an input element changes. It is commonly used with form elements like <input>, <textarea>, and <select>.It helps to take out the text wrtitten inside Input Giving Area of UI
        //iNPUT BOX IS TARGET 