import React, { useContext, useState } from "react";
import { TodoContext } from "./TodoProvider.jsx";

const Input = () => {
  const [text, setText] = useState("");
  const { dispatch } = useContext(TodoContext);

  const handleAdd = () => {
    if (text.trim() === "") return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text: text,
        completed: false,
      },
    });

    setText("");
  };

  return (
    <div>
      <input
        value={text}
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>ADD</button>
    </div>
  );
};

export default Input;