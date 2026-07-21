import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(

    CategoryScale,

    LinearScale,

    BarElement,

    Tooltip,

    Legend

);

function JobsChart({ stats }) {

    const data = {

        labels: [

            "Active",

            "Closed",

        ],

        datasets: [

            {

                label: "Jobs",

                data: [

                    stats.active_jobs,

                    stats.closed_jobs,

                ],

                backgroundColor: [

                    "#198754",

                    "#dc3545",

                ],

            },

        ],

    };

    return (

        <div className="card shadow">

            <div className="card-body">

                <h5>Job Status</h5>

                <Bar data={data} />

            </div>

        </div>

    );

}

export default JobsChart;