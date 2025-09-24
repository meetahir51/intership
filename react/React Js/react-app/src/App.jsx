import React from 'react'
import Home from './componets/Home'
import  './App.css'
import cat from './assets/download.jpeg'
import Form from './componets/Form'
function App() {
  return (
    <div>
      {/* <Home /> */}
      <img src={cat} alt="" />
      <Form/>
    </div>
  )
}

export default App
