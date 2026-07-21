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

            <div className="row">

    {students.length > 0 ? (

        students.map((student) => (

            <div
                key={student.id}
                className="col-lg-4 col-md-6 mb-4"
            >

                <div className="card shadow border-0 rounded-4 h-100">

                    <div className="card-body text-center">

                        <img
                            src={`https://ui-avatars.com/api/?name=${student.username}&background=2563eb&color=fff`}
                            alt={student.username}
                            className="rounded-circle mb-3"
                            width="90"
                            height="90"
                        />

                        <h5 className="fw-bold mb-1">

                            {student.username}

                        </h5>

                        <span className="badge bg-primary mb-3">

                            Student

                        </span>

                        <div className="text-start">

                            <p className="mb-2">
                                <strong>Department:</strong> {student.department}
                            </p>

                            <p className="mb-2">
                                <strong>Course:</strong> {student.course}
                            </p>

                            <p className="mb-3">
                                <strong>CGPA:</strong> {student.cgpa}
                            </p>

                        </div>

                        <button
                            className="btn btn-outline-danger rounded-pill w-100"
                            onClick={() => handleDelete(student.id)}
                        >
                            Delete Student
                        </button>

                    </div>

                </div>

            </div>

        ))

    ) : (

        <div className="col-12">

            <div className="card shadow border-0 rounded-4">

                <div className="card-body text-center py-5">

                    <h5 className="text-muted">

                        No students found

                    </h5>

                </div>

            </div>

        </div>

    )}

</div>

        </div>

    );

}

export default Students;