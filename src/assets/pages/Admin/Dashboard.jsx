import { useEffect, useState } from "react";
import { getAdminDashboard } from "../../../services/dashboardService";
import StatCard from "../../components/StatCard";

function AdminDashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const data = await getAdminDashboard();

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

        <div>

            <h2 className="mb-4">
                Admin Dashboard
            </h2>

            <div className="row">

                <StatCard
                    title="Students"
                    value={stats.total_students}
                />

                <StatCard
                    title="Companies"
                    value={stats.total_companies}
                />

                <StatCard
                    title="Jobs"
                    value={stats.total_jobs}
                />

                <StatCard
                    title="Applications"
                    value={stats.total_applications}
                />

            </div>

        </div>

    );

}

export default AdminDashboard;