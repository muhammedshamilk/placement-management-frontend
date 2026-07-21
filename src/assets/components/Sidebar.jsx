import { NavLink, useNavigate } from "react-router-dom";
import {
    FaTachometerAlt,
    FaUsers,
    FaUserGraduate,
    FaBuilding,
    FaBriefcase,
    FaFileAlt,
    FaCalendarAlt,
    FaCog,
    FaSignOutAlt,
    FaUser,
    FaBell,
} from "react-icons/fa";
import "../../style/sidebar.css";
import Swal from "sweetalert2";

function Sidebar({ isOpen, role = "admin" }) {
    const navigate = useNavigate();
    const menus = {

    admin: [

        { to: "/admin", icon: <FaTachometerAlt />, text: "Dashboard" },
        { to: "/admin/users", icon: <FaUsers />, text: "Users" },
        
        { to: "/admin/companies", icon: <FaBuilding />, text: "Companies" },
        { to: "/admin/jobs", icon: <FaBriefcase />, text: "Jobs" },
        { to: "/admin/applications", icon: <FaFileAlt />, text: "Applications" },
        { to: "/admin/interviews", icon: <FaCalendarAlt />, text: "Interviews" },
        {
    to: "/admin/notifications",
    icon: <FaBell />,
    text: "Notifications"
}

    ],

    student: [

        { to: "/student", icon: <FaTachometerAlt />, text: "Dashboard" },
        { to: "/student/profile", icon: <FaUser />, text: "My Profile" },
        { to: "/student/jobs", icon: <FaBriefcase />, text: "Available Jobs" },
        { to: "/student/applications", icon: <FaFileAlt />, text: "My Applications" },
        { to: "/student/interviews", icon: <FaCalendarAlt />, text: "Interviews" },
        { to: "/student/offers", icon: <FaFileAlt />, text: "Offer Letters" },
        {
    to: "/student/notifications",
    icon: <FaBell />,
    text: "Notifications"
},
        

    ],

   recruiter: [

    {
        to: "/recruiter",
        icon: <FaTachometerAlt />,
        text: "Dashboard"
    },

    {
        to: "/recruiter/company",
        icon: <FaBuilding />,
        text: "My Company"
    },

    {
        to: "/recruiter/jobs",
        icon: <FaBriefcase />,
        text: "My Jobs"
    },

    {
        to: "/recruiter/jobs/create",
        icon: <FaBriefcase />,
        text: "Post New Job"
    },

    {
        to: "/recruiter/interviews",
        icon: <FaCalendarAlt />,
        text: "Interviews"
    },
    {
    to: "/recruiter/offers",
    icon: <FaFileAlt />,
    text: "Offer Letters"
    },
{
    to: "/recruiter/notifications",
    icon: <FaBell />,
    text: "Notifications"
}
],



    officer: [

    {
        to: "/officer",
        icon: <FaTachometerAlt />,
        text: "Dashboard"
    },

    {
        to: "/officer/students",
        icon: <FaUserGraduate />,
        text: "Students"
    },

    {
        to: "/officer/companies",
        icon: <FaBuilding />,
        text: "Companies"
    },

    {
        to: "/officer/jobs",
        icon: <FaBriefcase />,
        text: "Jobs"
    },

    {
        to: "/officer/applications",
        icon: <FaFileAlt />,
        text: "Applications"
    },

    {
        to: "/officer/interviews",
        icon: <FaCalendarAlt />,
        text: "Interviews"
    },

    {
        to: "/officer/reports",
        icon: <FaUsers />,
        text: "Reports"
    },
{
    to: "/officer/notifications",
    icon: <FaBell />,
    text: "Notifications"
}
    ],

};
  const handleLogout = async () => {

    const result = await Swal.fire({

        title: "Logout",

        html: `
            <p style="font-size:15px;color:#64748b;">
                Are you sure you want to logout from
                <b>PlacementHub</b>?
            </p>

            <p style="font-size:14px;color:#94a3b8;">
                You will need to sign in again to access your dashboard.
            </p>
        `,

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, Logout",

        cancelButtonText: "Stay Logged In",

        confirmButtonColor: "#ef4444",

        cancelButtonColor: "#2563EB",

        reverseButtons: true,

        focusCancel: true,

    });

    if(result.isConfirmed){

        localStorage.clear();

        sessionStorage.clear();

        await Swal.fire({

            icon:"success",

            title:"Logged Out",

            text:"See you again!",

            timer:1200,

            showConfirmButton:false

        });

        navigate("/Login");

    }

};

    return (

        <aside className={`sidebar ${isOpen ? "show" : ""}`}>

            <div className="sidebar-logo">

                <h4>PMS</h4>

                <small>Placement Management</small>

            </div>

            <nav>

                {(menus[role] || []).map((item) => (

                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === `/${role}`}
                    >

                        {item.icon}

                        <span>{item.text}</span>

                    </NavLink>

                ))}

            </nav>

            <div className="sidebar-footer">

                
                <button
    className="sidebar-logout"
    onClick={handleLogout}
>
    <FaSignOutAlt />
    <span>Logout</span>
</button>
            </div>

        </aside>

    );

}

export default Sidebar;