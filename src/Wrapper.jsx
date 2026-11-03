function Wrapper({ children, color = "green" }) {
    return (
        <>
            <div style={{ color: color, border: `5px solid ${color}` }}>
                {children}
            </div >
        </>
    )

}
export default Wrapper