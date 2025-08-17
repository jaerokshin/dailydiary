import { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState([1,2,3])

  const addCount = () => {
    let copy = [...count];
    copy[0] = copy[0] + 1;
    copy[1] = copy[1] + 2;
    copy[2] = copy[2] + 3;    
    setCount(copy)
  }

  return (
    <>
      <div className="card">
        <button onClick={addCount}>
          count is {count[1]}
        </button>        
      </div>

    </>
  )
}

export default App
