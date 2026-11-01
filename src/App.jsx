import { useState } from "react";
import Counter from './Counter.jsx'
function App() {
  const [fruit, setFruit] = useState("Apple");
  const [count, setCount] = useState(1);
  return (
    <>
      <h1>State in React JS</h1>
      <h1>{fruit}</h1>
      <h1>{count}</h1>
      <button onClick={() => { setFruit("Banana") }}>Change the fruit</button>
      <button onClick={() => { setCount(count + 1) }}>Change the count</button>
      <Counter />
    </>
  )
}

export default App
