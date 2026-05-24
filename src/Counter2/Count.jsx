
import React,{ useState } from "react";
import Decrement from './Decrement'
import Increment from './Increment'
import Text from './Text'

const Count=()=>{
    const [count, setCount] = useState(0); //0 is initial value, SetCount is fuction to Update the value .., UseState is state that show Component on UI 
    return (
        <div>
            <Increment count={count} setCount={setCount}></Increment>
           
            <Text count={count}></Text>
             <Decrement  count={count} setCount={setCount}></Decrement>
        </div>
    )
}
export default Count