import React, { useReducer } from "react";
import reducer from "./reducer.js";
import initialState from "./initialState.js";

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <button onClick={() => dispatch({ type: "INC" })}>+</button>
            <span>{state.count}</span>
            <button onClick={() => dispatch({ type: "DEC" })}>-</button>
        </div>
    );
};

export default Counter;