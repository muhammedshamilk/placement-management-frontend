import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function ApplicationsChart({ stats }) {

    const data = {

        labels: [

            "Pending",

            "Selected",

            "Rejected",

        ],

        datasets: [

            {

                data: [

                    stats.pending_applications,

                    stats.selected_students,

                    stats.rejected_students,

                ],

                backgroundColor: [

                    "#ffc107",

                    "#198754",

                    "#dc3545",

                ],

            },

        ],

    };

    return (

        <div className="card shadow">

            <div className="card-body">

                <h5>Applications Status</h5>

                <Pie data={data} />

            </div>

        </div>

    );

}

export default ApplicationsChart;