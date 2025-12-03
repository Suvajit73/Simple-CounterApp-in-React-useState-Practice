import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  function increase(){
    setNum(num+1)
  }
  function decrease(){
    setNum(num-1)
  }
  function jumpFive(){
    setNum(num+5)
  }
  return (
    <div className='contain'>
      <h1>{num}</h1>
      <button onClick={decrease}>Decrease</button>
      <button onClick={increase}>Increase</button>
      <button onClick={jumpFive}>Jump by 5</button>
    </div>
  )
}

export default App 