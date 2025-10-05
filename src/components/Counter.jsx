import React, { useState } from 'react'
// import "./counter.css"

const Counter = () => {
    const[count,setCount]=useState(0);
  return (
    <div className='game-container'>
      <h1 className='count'>{count}</h1>
      <div className='button-container'>
        <button onClick={()=>setCount(count+1)}>+</button>
        <button onClick={()=>setCount(count-1)}>-</button>
        <button onClick={()=>setCount(0)}>🗑️</button>
      </div>
    </div>
  )
}

export default Counter
