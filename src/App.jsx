import { useState } from 'react'
import './App.css'

function App() {
   let [counter, setCounter] = useState(15)

   const addValue = () => {
    setCounter(counter+1);
   }

   const removeValue = () => {
    setCounter(counter - 1);
    condition(counter);
   }

  return (
    <>
        <h1>Vite project</h1>
        <button onClick={addValue} disabled = {counter >= 25}>Add Value{counter}</button>
        <button onClick={removeValue} disabled = {counter<=0}>Remove Value {counter}</button>
    </>
  )
}

export default App
