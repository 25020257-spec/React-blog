import { useState } from "react"
import "./App.css"
function App() {
  const [name, setName] = useState("")
  const [pw, setPw] = useState("")
  const [email, setEmail] = useState("")
  return (

    <div id="input" >
      <h1>Đăng nhập</h1>
      <input type="text" value={name} placeholder="UserNam..." onChange={(event) => setName(event.target.value)} />

      <input type="text" value={pw} placeholder="password..." onChange={(event) => setPw(event.target.value)} />

      <input type="text" value={email} placeholder="Email..." onChange={(event) => setEmail(event.target.value)} />
      <button>Submit</button>
      <button onClick={() => { setName(""); setPw(""); setEmail("") }}>Clear</button>
      <h3>UserName: {name}</h3>
      <h3>PassWord: {pw}</h3>
      <h3>Email: {email}</h3>
    </div>



  )

}

export default App
