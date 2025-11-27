import React from 'react'
import './App.css'

function App() {
  let msg  =  "Welcome"
  let langs = ["c","c++","java"]
  let langs2 = [
    {id:1,lang:"c",book:"hello"},
    {id:2,lang:"c++"},
    {id:3,lang:"java"}
  ];

  return (
    <>
      <h1>hello </h1>
      <h1>{`hello ${msg}`}</h1>
      {langs.map((item,index)=> <li key={index}>{item}</li>)}
      {langs2.map((obj)=> <li key={obj.id}>{obj.book?`lang:${obj.lang} 
      and Book:${obj.book}`:`lang:${obj.lang}`}
      </li>)}
      <h1>world </h1>
    </>
  )
}

export default App