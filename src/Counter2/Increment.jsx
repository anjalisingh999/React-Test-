import React from "react";



const Increment=({count,setCount})=> {
  return (
    
    <div>
        <button onClick={() => setCount(count + 1)}>
        +
      </button>

    </div>
  );
}

export default Increment