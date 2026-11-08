function StudentRender({ studentList }) {
    return (
        <>

            {studentList && studentList.length > 0 ? studentList.map((student) => <ul key={student.id} style={{ backgroundColor: "yellow" }} >
                <li>{student.ten}</li>
                <li>{student.tuoi} </li>
                <li> {student.email}</li>
            </ul >
            ) : <h3 style={{ backgroundColor: "yellow" }}>không có học sinh</h3>
            }


        </>
    )
}
export default StudentRender