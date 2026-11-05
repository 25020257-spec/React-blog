import { useState } from "react"
import "./App.css"
import Clock from "./Clock.jsx"
function App() {
  const [color, setColor] = useState("green")

  return (
    <>
      <h1>Digital Clock</h1>
      <select onChange={(event) => setColor(event.target.value)} >
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>

      </select >
      <Clock color={color} />

    </>




  )

}

export default App
