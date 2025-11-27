import React, {useState} from 'react'

const Name = ()=> {
    let [name,setName] = useState("hello.");

    const change = ()=>{
        setName("Harsh");
    }
  return (
    <div>
        <button onClick = {change}>change</button>
        <b>{name}</b>
    </div>
  )
}

export default Name