import React from 'react'
import Home from './components/Home'
import Test from './components/Test'

const App = () => {
  // const car={name:'swift',model:19}
  const car =[{name:'swift',model:20},{name:'honda',model:40}]
  //const Student={name:'meet',roll:20}
  const Student=[{name:'meet',roll:20,},{name:'mayur',roll:21}]
  return (
   <>
   {/* <Home car={car}/> */}
   {car.map((item)=>(<><Home name={item.name} model={item.model}/></>))}
  {Student.map((tet)=>(<><Test name={tet.name} roll={tet.roll}/></>))}
  
   </>
  )
}

export default App
