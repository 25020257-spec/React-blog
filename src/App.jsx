import { useState } from "react"
import "./App.css"
import Clock from "./Clock.jsx"
import CityRender from "./CityRender.jsx"
import StudentRender from "./Student.jsx"
function App() {
  const [color, setColor] = useState("green")
  const danhSachNhanVien = [
    {
      id: 1,
      ten: "Nguyễn Văn A",
      tuoi: 30,
      email: "nguyenvana@company.com",
      danhSachHocVien: [
        {
          id: 101,
          ten: "Trần Văn X",
          tuoi: 20,
          email: "tranvanx@gmail.com"
        },
        {
          id: 102,
          ten: "Lê Thị Y",
          tuoi: 21,
          email: "lethiy@gmail.com"
        }
      ]
    },
    {
      id: 2,
      ten: "Phạm Thị B",
      tuoi: 27,
      email: "phamthib@company.com",
      danhSachHocVien: [
        {
          id: 103,
          ten: "Hoàng Văn Z",
          tuoi: 19,
          email: "hoangvanz@gmail.com"
        }
      ]
    },
    {
      id: 3,
      ten: "Lê Hoàng C",
      tuoi: 35,
      email: "lehoangc@company.com",
      danhSachHocVien: []
    }
  ];
  return (

    <>
      <CityRender cityList={danhSachNhanVien} />

    </>




  )

}

export default App
