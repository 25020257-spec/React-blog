import { useState } from "react"
import "./App.css"
function App() {
  const [skills, setSkill] = useState([])
  const Check = (event) => {
    if (event.target.checked) {
      setSkill([...skills, event.target.value])
    }
    else { setSkill(skills.filter((item) => item != event.target.value)) }
  }
  return (
    <>
      <input type="checkbox" onChange={Check} id="phd" value="PHD" />
      <label htmlFor="phd">PHD</label>
      <br />
      <br />
      <input type="checkbox" onChange={Check} id="node" value="Node" />
      <label htmlFor="node">Node</label>
      <br />
      <br />
      <input type="checkbox" onChange={Check} id="js" value="JS" />
      <label htmlFor="js">JS</label>
      <h3>{skills}</h3>
    </>




  )

}

export default App
