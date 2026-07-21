import { useEffect, useState } from "react";
import { getRecentApplications } from "../../../services/dashboardService";

function RecentApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {
        try {
            const data = await getRecentApplications();
            setApplications(data);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="card shadow mt-4">
            <div className="card-body">

                <h5 className="mb-3">
                    Recent Applications
                </h5>

                <table className="table table-hover">

                    <thead>

                        <tr>
                            <th>Student</th>
                            <th>Job</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {applications.map((app) => (

                            <tr key={app.id}>

                                <td>{app.student}</td>

                                <td>{app.job}</td>

                                <td>{app.status}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        </div>
    );
}

export default RecentApplications;