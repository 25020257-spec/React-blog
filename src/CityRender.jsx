import StudentRender from "./Student.jsx"
function CityRender({ cityList }) {
    console.log(cityList)
    return (
        <>
            <h1>Nhan vien</h1>

            {cityList.map((nhanvien) =>
                <div key={nhanvien.id} style={{ padding: "10px", backgroundColor: "white", borderRadius: "10px", margin: "10px" }}>
                    <h3>{nhanvien.ten}</h3>
                    <h3>Học sinh</h3>
                    <StudentRender studentList={nhanvien.danhSachHocVien} />
                </div>

            )}</>)
}
export default CityRender