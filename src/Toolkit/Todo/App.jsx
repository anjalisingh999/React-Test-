// App.jsx

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { add, edit,  deletetodo } from './todoSlice.js';

const App = () => {
  // Get todos array from Redux store
  const todos = useSelector((state) => state.todo.todos);

  // Get dispatch function
  const dispatch = useDispatch();

  // Local state for input text
  const [text, setText] = useState('');

  // Add a new todo
  const handleAdd = () => {
    if (text.trim() === '') return;

    dispatch(add(text));
    setText('');
  };

  // Edit an existing todo
  const handleEdit = (todo) => {
    const newText = prompt('Edit Todo:', todo.text);

    if (newText && newText.trim() !== '') {
      dispatch(
        edit({
          id: todo.id,
          text: newText,
        })
      );
    }
  };

  return (
    <div>
      {/* Input and Add Button */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>ADD</button>

      {/* Todo List */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <button onClick={() => handleEdit(todo)}>
              Edit
            </button>

            <button
              onClick={() => dispatch(deletetodo(todo.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;