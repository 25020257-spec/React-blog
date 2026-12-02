import { useEffect } from "react"

function Counter({ count, data }) {
    useEffect(() => { console.log("mounting") }, [])
    useEffect(() => { console.log("updating") }, [count])
    useEffect(() => { return () => { console.log("unmounting") } }, [])
    return (

        <div>
            Counter:{count}
            data:{data}
        </div>
    )

}
export default Counter