import React from 'react'
import {useSelector, useDispatch} from 'react-redux'

const App=()=>{
    const count = useSelector((state)=> state.count);
    const dispatch =useDispatch();
    return (
        <div>
             <button onClick={() => dispatch({ type: 'INC' })}>+</button>
            <span>{count}</span>
            <button onClick={() => dispatch({ type: 'DEC' })}>-</button>
        </div>
    )
}

export default App;