import React from "react";

const Decrement=({count,setCount})=> {


  return (
    <div>
        <button onClick={() => setCount(count - 1)}>
        -
      </button>

    </div>
  );
}

export default Decrement