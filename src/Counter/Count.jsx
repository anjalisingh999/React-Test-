import React,{ useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); //count is initial value like 0, setCount is after value , Usestate is a State , it does not only Update the console but Also update the UI (html), like it keep re-rendering

  return (
    <div>
        <button onClick={() => setCount(count - 1)}>
        -
      </button>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
       +
      </button>
    </div>
  );
}

export default Counter