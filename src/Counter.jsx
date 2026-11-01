import { useState } from "react"
function Counter() {
    const [counter, setCounter] = useState(1)
    const [counter1, decreaseCounter] = useState(2)
    return (

        <>
            <h1>Counter:{counter}</h1>
            <button onClick={() => { setCounter(counter + 1) }}></button>
            <h1>Counter1:{counter1}</h1>
            <button onClick={() => { decreaseCounter(counter1 - 1) }}></button>
        </>
    )

}
export default Counter