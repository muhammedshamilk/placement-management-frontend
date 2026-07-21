import { FaBars, FaBell, FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/navbar.css";
import { getUnreadNotifications } from "../../services/notificationService";
function Navbar({ toggleSidebar }) {

    const [unreadCount, setUnreadCount] = useState(0);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

    const currentUser = JSON.parse(
        localStorage.getItem("user")
    );

    setUser(currentUser);

    loadNotifications();

}, []);

    const handleNotifications = () => {

        if (user?.role) {

            navigate(`/${user.role}/notifications`);

        }

    };
const loadNotifications = async () => {

    try {

        const data = await getUnreadNotifications();

        setUnreadCount(data.length);

    }

    catch (error) {

        console.log(error);

    }

};
    return (

        <header className="top-navbar">

            <div className="navbar-left">

                <button
                    className="menu-btn"
                    onClick={toggleSidebar}
                >
                    <FaBars />
                </button>

                <h4 className="mb-0">

                    PlacementHub

                </h4>

            </div>

            <div className="navbar-right">

                <div
    className="notification-wrapper"
    onClick={handleNotifications}
>

    <FaBell
        size={22}
        className="notification-bell"
    />

    {unreadCount > 0 && (

        <span className="notification-badge">

            {unreadCount}

        </span>

    )}

</div>

                <div className="user-info">

                    <FaUserCircle size={36} />

                    <div>

                        <h6 className="mb-0">

                            {user?.username}

                        </h6>

                        

                    </div>

                </div>

            </div>

        </header>

    );

}

export default Navbar;