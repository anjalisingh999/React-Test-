import React,{useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement,add } from './counterSlice';

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [text, setText]= useState("");
   

  return (
    <div>
      <div>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)}></input>
       <button onClick={() => dispatch(add(parseInt(text)))}>ADD</button>
      </div>
      <button onClick={() => dispatch(increment())}>+</button>
      <span>{count}</span>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
};
export default App;