import { useState } from 'react';
function Show({ count }) {
  if (count > 0) { return <h2>So duong</h2> }
  else if (count === 0) { return <h2>so bang khong</h2> }
  else { return <h2>so am</h2> }
}
function App() {
  const [display, setDisplay] = useState(true)
  const [state, setState] = useState(true)
  const [count, setCount] = useState(1);

  return (

    <>
      <h1>Toggle in React JS</h1>
      {display ? <h1>Show content</h1> : null}
      <button onClick={() => {
        setDisplay(!display);
        setState(!state)
      }}>{state ? "Hide" : "Show"}</button>
      {Show({ count })}
      <button onClick={() => setCount(count + 1)}>Up</button>
      <button onClick={() => { setCount(count - 1); console.log(count); }}>Down</button>

    </>
  )

}

export default App
