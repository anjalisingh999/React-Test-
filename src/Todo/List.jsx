import React from 'react'

const List = ({ todos, setTodos, setEditId, setText }) => {
  return (
    <ul>
      {todos.map((ele) => (
        <li key={ele.id}>
          {ele.value}

          <button onClick={() => {
            setText(ele.value);
            setEditId(ele.id);
          }}>
            Edit
          </button>

          <button onClick={() => {
            const updatedTodos = todos.filter(
              (item) => item.id !== ele.id
            );
            setTodos(updatedTodos);
          }}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
export default List
//map is HOF which return Function , Parameters and Values all . Just to return every componrnt of todos object in the list Map is best for it , it will return all elements added in todos . // Why using Map not Loops here?
//item is that particular value filtered out from todos element , every element have unique ids so does items , if both id matches then delete , of not then let the item be in list 