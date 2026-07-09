import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../../../services/studentService";

function Students() {

    const [students, setStudents] = useState([]);

    useEffect(() => {

        loadStudents();

    }, []);

const loadStudents = async () => {
    try {
        const data = await getStudents();

        console.log(data);

        setStudents(data);
    } catch (err) {
        console.log(err);
    }
};

    

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this student?"))
            return;

        await deleteStudent(id);

        loadStudents();

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between mb-4">

                <h2>Students</h2>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Name</th>

                        <th>Department</th>

                        <th>Course</th>

                        <th>CGPA</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        students.map(student => (

                            <tr key={student.id}>

                                <td>{student.username}</td>

                                <td>{student.department}</td>

                                <td>{student.course}</td>

                                <td>{student.cgpa}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            handleDelete(student.id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Students;