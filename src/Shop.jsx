function Click() {
    alert("GÂu Gâu")
}
function ClickClick() {
    function Click() { alert("helloo") }
    return (<>
        <h1>Hello</h1>
        <button onClick={() => Click()}>Click Me</button>
    </>
    )
}
export default ClickClick