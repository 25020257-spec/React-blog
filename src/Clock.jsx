import { useState, useEffect } from 'react'
const Clock = ({ color }) => {

    const [time, setTime] = useState("");
    const timer = useEffect(() => {
        setInterval(() => { setTime(new Date().toLocaleTimeString()) }, 1000);
        return () => {
            clearInterval(timer);
        }
    }, [])
    return (
        <>
            <h1 style={{ padding: "10px", color: color, backgroundColor: "#000", width: "170px", borderRadius: "10px" }}>{time}</h1>
        </>)


}
export default Clock