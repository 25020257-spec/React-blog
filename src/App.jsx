import { useState } from "react"
function App() {
  const [val, setVal] = useState("NguyenManh")
  return (

    <>
      <h1>Get Input field value</h1>
      <input type="text" value={val} onChange={(event) => setVal(event.target.value)} placeholder="Enter User Name" />
      <h2>{val}</h2>
      <button onClick={() => setVal("")}>Clear</button>
    </>


  )

}

export default App
