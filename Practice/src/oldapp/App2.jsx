import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Body from '../components/Body'
function App() {
  return (
    <div>
        <Header/>
        <Body info = "this is me" msg ="ok"/>
        <Footer/>
    </div>

  )
}

export default App