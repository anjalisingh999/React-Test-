import React, { useState, useContext } from "react";
import { TodoContext } from "./TodoContext";

function TodoInput() {
  const [input, setInput] = useState("");
  const { addTodo } = useContext(TodoContext);

  const handleAdd = () => {
    addTodo(input);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;