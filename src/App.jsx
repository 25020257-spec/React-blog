import { useState } from 'react';
import User from './User.jsx'
function App() {
  const hello = ["diu", 'to', 'be']
  return (
    <>
      <User name={hello} age={2} />
    </>


  )

}

export default App
