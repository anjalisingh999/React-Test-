import React  from "react"
import reducer from"./reducer.js"
import initialState from "./initialState.js"
import Counter from './counter.jsx'
const App=()=>{
    return (
        <div>
            <Counter/>
        </div>
    )
}
export default App