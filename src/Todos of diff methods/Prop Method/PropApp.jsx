import React, { useState } from "react";
import PropInput from "./PropInput";
import PropList from "./PropList";

function PropApp() {
  const [todos, setTodos] = useState([]);

  // Add new todo
  const addTodo = (text) => {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
    };

    setTodos([...todos, newTodo]);
  };

  // Delete todo
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };

  // Edit todo
  const editTodo = (id, newText) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    );

    setTodos(updatedTodos);
  };

  return (
    <div>
      <h1>Simple Todo App</h1>

      {/* Input Component */}
      <PropInput addTodo={addTodo} />

      {/* List Component */}
      <PropList
        todos={todos}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default PropApp;