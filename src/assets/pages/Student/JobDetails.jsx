import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {

    getJob,

    getJobMatch

} from "../../../services/jobService";
import { checkApplication } from "../../../services/applicationService";

function JobDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [match, setMatch] = useState(null);
    const [applied, setApplied] = useState(false);

    useEffect(() => {
        loadJob();
    }, []);

    const loadJob = async () => {

        try {

            const jobData = await getJob(id);

            setJob(jobData);
            const matchData = await getJobMatch(id);

            setMatch(matchData);

            const result = await checkApplication(id);

            setApplied(result.applied);

        } catch (error) {

            console.log(error);

        }

    };

    if (!job) {
        return (
            <div className="text-center mt-5">
                <h4>Loading...</h4>
            </div>
        );
    }

    return (

        <div className="container-fluid">

            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="card shadow border-0 rounded-4">

                <div className="card-body p-5">

                    <div className="d-flex justify-content-between">

                        <div className="d-flex">

                            <img
                                src={`https://ui-avatars.com/api/?name=${job.company_name}&background=111827&color=fff`}
                                className="rounded-circle me-3"
                                width="70"
                                height="70"
                                alt=""
                            />

                            <div>

                                <h2 className="fw-bold">
                                    {job.title}
                                </h2>

                                <h5 className="text-secondary">
                                    {job.company_name}
                                </h5>

                            </div>

                        </div>

                        <span className="badge bg-success fs-6">
                            Open
                        </span>

                    </div>

                    <hr className="my-4" />

                    <div className="row">

                        <div className="col-md-6 mb-4">
                            <strong>📍 Location</strong>
                            <p>{job.location}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>💰 Salary Package</strong>
                            <p>{job.salary_package}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>🏢 Job Type</strong>
                            <p>{job.job_type.replace("_", " ")}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>👥 Vacancies</strong>
                            <p>{job.vacancies}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>🎓 Minimum CGPA</strong>
                            <p>{job.minimum_cgpa}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>📅 Application Deadline</strong>

                            <p>
                                {new Date(job.application_deadline).toLocaleDateString(
                                    "en-GB",
                                    {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                    }
                                )}
                            </p>

                        </div>

                    </div>

                    <hr />

                    <h4 className="fw-bold mb-3">
                        Job Description
                    </h4>

                    <p>{job.description}</p>

                    <hr />

                    <h4 className="fw-bold mb-3">
                        Requirements
                    </h4>

                    <p>{job.requirements}</p>

                    <hr />

                    <h4 className="fw-bold mb-3">
                        Skills Required
                    </h4>

                    <div>

                        {job.skills_required.split(",").map((skill, index) => (

                            <span
                                key={index}
                                className="badge bg-dark me-2 mb-2 p-2"
                            >
                                {skill.trim()}
                            </span>

                        ))}

                    </div>

                    <div className="mt-5">

    {match && (

        <div className="match-card mb-4">

            <h4>🎯 Resume Match Score</h4>

            <h2>{match.match_percentage}%</h2>

            <span
                className={`match-badge ${match.match_level
                    .replace(/\s+/g, "")
                    .toLowerCase()}`}
            >
                {match.match_level}
            </span>

            <div className="progress my-3">

                <div
                    className="progress-bar"
                    style={{
                        width: `${match.match_percentage}%`
                    }}
                >
                    {match.match_percentage}%
                </div>

            </div>

            <div className="mt-3">

                <h5>✅ Matched Skills</h5>

                {match.matched_skills.map((skill, index) => (

                    <span
                        key={index}
                        className="badge bg-success me-2 mb-2"
                    >
                        {skill}
                    </span>

                ))}

            </div>

            <div className="mt-3">

                <h5>❌ Missing Skills</h5>

                {match.missing_skills.map((skill, index) => (

                    <span
                        key={index}
                        className="badge bg-danger me-2 mb-2"
                    >
                        {skill}
                    </span>

                ))}

            </div>

        </div>

    )}

    <div className="text-end">

        {applied ? (

            <button
                className="btn btn-success btn-lg"
                disabled
            >
                ✔ Applied
            </button>

        ) : (

            <button
                className="btn btn-dark btn-lg"
                onClick={() =>
                    navigate(`/student/jobs/${job.id}/apply`)
                }
            >
                Apply Now
            </button>

        )}

    </div>

</div>

                </div>

            </div>

        </div>

    );

}

export default JobDetails;