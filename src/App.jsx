
function App() {
  const Student = [

    {
      id: 2,
      ten: "Tran Thi B",
      gioi_tinh: "Nu",
      tuoi: 19,
      diem: 9.0
    },
    {
      id: 3,
      ten: "Le Van C",
      gioi_tinh: "Nam",
      tuoi: 21,
      diem: 7.5
    },
    {
      id: 4,
      ten: "Pham Thi D",
      gioi_tinh: "Nu",
      tuoi: 20,
      diem: 8.2
    },
    {
      id: 5,
      ten: "Hoang Van E",
      gioi_tinh: "Nam",
      tuoi: 22,
      diem: 7.8
    }
  ]
  return (

    <>
      <h1>Danh sach hoc sinh</h1>

      {Student.map((student) => {
        return (<div key={student.id} style={{
          border: "1px solid green",
          margin: "10px",
          padding: "10px",
          borderRadius: "10px",
          width: "400px"

        }}>
          <h3>Name:<span style={{ color: "green" }}>{student.ten}</span></h3>
          <h2>Age:{student.tuoi}</h2>
          <h2>Gender:{student.gioi_tinh}</h2>
          <h2>Score:{student.diem}</h2>


        </div>)
      })}


    </>


  )

}

export default App
