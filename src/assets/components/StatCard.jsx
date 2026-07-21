import {
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaFileAlt,
    FaCalendarCheck,
    FaUserCheck,
    FaUserTimes,
    FaClock,
    FaUserTie,
    FaUsers,
} from "react-icons/fa";

function StatCard({
    title,
    value,
    subtitle,
    icon,
    color = "primary",
}) {

    const icons = {

        Students: <FaUserGraduate />,
        Companies: <FaBuilding />,
        Jobs: <FaBriefcase />,
        Applications: <FaFileAlt />,
        Interviews: <FaCalendarCheck />,
        Selected: <FaUserCheck />,
        Rejected: <FaUserTimes />,
        Pending: <FaClock />,
        Officers: <FaUserTie />,
        Recruiters: <FaUsers />,
        "Active Jobs": <FaBriefcase />,
        "Applied Jobs": <FaBriefcase />,
        "Under Review": <FaClock />,
        Shortlisted: <FaUserCheck />,
        "Upcoming Interviews": <FaCalendarCheck />,

    };

    return (

        <div className="col-xl-3 col-lg-4 col-md-6 mb-4">

            <div className="stat-card">

                <div className={`stat-icon bg-${color}`}>

                    {icon || icons[title]}

                </div>

                <div className="stat-content">

                    <h6>

                        {title}

                    </h6>

                    <h2>

                        {value}

                    </h2>

                    <small>

                        {subtitle || `Total ${title}`}

                    </small>

                </div>

            </div>

        </div>

    );

}

export default StatCard;