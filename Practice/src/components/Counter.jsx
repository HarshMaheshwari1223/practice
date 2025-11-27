import React,{useState} from 'react'

const Counter =(props)=> {
   
  let {count}  = props;
  function decrement()
  {
    setCount(()=>count--);
    console.log(count);
  }

  const increment = ()=> {
    setCount(()=>count++);
    console.log(count);
  }
  return (
    <div>
        <button className="btn btn-primary" onClick = {decrement}>Decrement</button>
        <b> {count} </b>
        <button className = "btn btn-primary" onClick = {increment}>increment</button>
    </div>
  )
}

export default Counter