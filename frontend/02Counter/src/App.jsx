import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15)

  const addValue=()=>{
    if(counter<20){
      setCounter(counter+1)
    }
    else{
    setCounter(counter)
    }
    
}
  const removeValue =()=>{
    if(counter>0){
      setCounter(counter-1)
    }
    else{
    setCounter(counter)
    }
    }

  return (
    <>
      <h1>react</h1>
      <h2>Counter Value:{counter}</h2>
      <br></br>
      <button onClick={addValue}>Add Value {counter}</button>
      <button onClick={removeValue}>Remove Value {counter}</button>
      <p>footer: {counter}</p>
    </>
  )
}

export default App
