import { useEffect, useState } from "react";
import { getStudentDashboard } from "../../../services/dashboardService";
import StatCard from "../../components/StatCard";

function Dashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getStudentDashboard();

            setStats(data);

        }

        catch (err) {

            console.log(err);

        }

    };

    if (!stats) {

        return <h4>Loading...</h4>;

    }

    return (

        <div className="mb-5">

    <h2 className="fw-bold">

        Welcome Back 👋

    </h2>

    <p className="text-secondary">

        Here's your placement overview.

    </p>



            <div className="row">

                <StatCard
                    title="Applied Jobs"
                    value={stats.jobs_applied}
                />

                <StatCard
                    title="Under Review"
                    value={stats.under_review}
                />

                <StatCard
                    title="Shortlisted"
                    value={stats.shortlisted}
                />

                <StatCard
                    title="Upcoming Interviews"
                    value={stats.upcoming_interviews}
                />

            </div>

            <div className="row">

                <StatCard
                    title="Selected"
                    value={stats.selected_jobs}
                />

                <StatCard
                    title="Rejected"
                    value={stats.rejected_jobs}
                />

            </div>

        </div>

    );

}

export default Dashboard;