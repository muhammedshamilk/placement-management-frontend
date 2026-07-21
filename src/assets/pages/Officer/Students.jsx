import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getOfficerStudents } from "../../../services/studentService";

function Students() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {

        try {

            const data = await getOfficerStudents();

            console.log(data);

            setStudents(data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">
                    Students
                </h2>

            </div>

            <div className="row">

                {students.length === 0 ? (

                    <div className="col-12">

                        <div className="card shadow border-0 rounded-4">

                            <div className="card-body text-center p-5">

                                No Students Found

                            </div>

                        </div>

                    </div>

                ) : (

                    students.map((student) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={student.id}
                        >

                            <div className="card shadow border-0 rounded-4 h-100">

                                <div className="card-body">

                                    <h4 className="fw-bold">

                                        {student.username}

                                    </h4>

                                    <hr />

                                    <p>

                                        <strong>Email :</strong>

                                        {" "}

                                        {student.email}

                                    </p>

                                    <p>

                                        <strong>Department :</strong>

                                        {" "}

                                        {student.department}

                                    </p>

                                    <p>

                                        <strong>Course :</strong>

                                        {" "}

                                        {student.course}

                                    </p>

                                    <p>

                                        <strong>CGPA :</strong>

                                        {" "}

                                        {student.cgpa}

                                    </p>

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            navigate(`/officer/students/${student.id}`)
                                        }
                                    >

                                        View Profile

                                    </button>

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Students;