import React from "react";
import TodoProvider from "./TodoProvider.jsx";
import Input from "./input.jsx";
import List from "./List.jsx";

const App = () => {
  return (
    <TodoProvider>
      <h1>Todo App</h1>
      <Input />
      <List />
    </TodoProvider>
  );
};

export default App;