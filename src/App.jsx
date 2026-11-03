import { useState } from 'react';

function App() {
  const [display, setDisplay] = useState(true)
  const [state, setState] = useState(true)
  const [count, setCount] = useState(-1);

  return (

    <>
      <h1>Toggle in React JS</h1>
      {display ? <h1>Show content</h1> : null}
      <button onClick={() => {
        setDisplay(!display);
        setState(!state)
      }}>{state ? "Hide" : "Show"}</button>
      {count < 0 ? <h1>So am</h1>
        : count === 0 ? <h1>so bang khong</h1>
          : count > 0 ? <h1>so lon hon khong </h1> : null
      }
      <button onClick={() => setCount(count + 1)}>Up</button>
      <button onClick={() => { setCount(count - 1); console.log(count); }}>Down</button>

    </>
  )

}

export default App
