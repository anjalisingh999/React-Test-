import React from "react";
import { TodoProvider } from "./TodoContext";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

function App() {
  return (
    <TodoProvider>
      <h1>Todo App with Context API</h1>
      <TodoInput />
      <TodoList />
    </TodoProvider>
  );
}

export default App;