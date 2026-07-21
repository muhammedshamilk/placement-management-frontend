import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getOfficerStudent } from "../../../services/studentService";

function StudentProfile() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);

    useEffect(() => {

        loadStudent();

    }, [id]);

    const loadStudent = async () => {

        try {

            const data = await getOfficerStudent(id);

            console.log(data);

            setStudent(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!student) {

        return (
            <div className="container-fluid">
                Loading...
            </div>
        );

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2 className="fw-bold">

                    Student Profile

                </h2>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate(-1)}
                >

                    Back

                </button>

            </div>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body">

                    <p><strong>Name :</strong> {student.username}</p>

                    <p><strong>Email :</strong> {student.email}</p>

                    <p><strong>Phone :</strong> {student.phone}</p>

                    <p><strong>Department :</strong> {student.department}</p>

                    <p><strong>Course :</strong> {student.course}</p>

                    <p><strong>Academic Year :</strong> {student.academic_year}</p>

                    <p><strong>CGPA :</strong> {student.cgpa}</p>

                    <p><strong>Skills :</strong> {student.skills}</p>

                    <p><strong>Gender :</strong> {student.gender}</p>

                    <p><strong>DOB :</strong> {student.dob}</p>

                    {student.resume && (

                        <a
                            href={student.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-dark"
                        >

                            Download Resume

                        </a>

                    )}

                </div>

            </div>

        </div>

    );

}

export default StudentProfile;