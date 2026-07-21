import React from 'react'
import { useState } from 'react'
const Counter = () => {
    let [count, setCount]=useState(0);

    const minus=()=>{
        if(count >= 1){
            setCount(count-1);
        }
    }
  return (
    <div>
        <p>Current count : {count}</p>
      <button onClick={() => setCount(count + 1)}>
         Increment
      </button>
      <button onClick={minus}>
        Decrement
      </button>
    </div>
  )
}

export default Counter
