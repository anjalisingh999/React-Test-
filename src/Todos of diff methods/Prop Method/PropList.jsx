import React from "react";
import PropItem from "./PropItem";

function PropList({ todos, deleteTodo, editTodo }) {
  return (
    <div>
      {todos.map((todo) => (
        <PropItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
}

export default PropList;