import React, { useContext } from "react";
import { TodoContext } from "./TodoProvider.jsx";

function List() {
  const { state } = useContext(TodoContext);

  return (
    <div>
      {state.todos.map((todo) => (
        <div key={todo.id}>{todo.text}</div>
      ))}
    </div>
  );
}

export default List;