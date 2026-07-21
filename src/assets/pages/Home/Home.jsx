import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

    return (

        <div className="home-page">

            {/* Navbar */}

            <nav className="navbar">

                <div className="logo">

                    PlacementHub

                </div>

                <div className="nav-links">

                    <a href="#about" className="get-started-nav">About</a>

                

                </div>

            </nav>

            {/* Hero Section */}

            <section className="hero">

                <div className="hero-left">

                    <span className="tag">

                        Placement Management System

                    </span>

                    <h1>

                        Your Career <br />

                        Starts Here.

                    </h1>

                    <p>

                        PlacementHub is a modern Placement Management System that
                        connects students, recruiters, placement officers, and
                        administrators on one secure platform. Manage placements,
                        job applications, interviews, and recruitment with ease.

                    </p>

                    <Link

                        to="/login"

                        className="hero-btn"

                    >

                        Get Started →

                    </Link>

                </div>

<div className="hero-right">

    <div className="shape shape1"></div>

    <div className="shape shape2"></div>

    <div className="shape shape3"></div>

    

</div>                            </section>


            {/* About */}

<section
    id="about"
    className="about"
>

    <h2>

        About PlacementHub

    </h2>

    <p>

        PlacementHub is a modern Placement Management System designed
        to simplify campus recruitment by connecting students,
        recruiters, placement officers, and administrators on a
        single platform. Students can build professional profiles,
        upload resumes, and apply for jobs, while recruiters can
        post opportunities, review applications, and schedule
        interviews efficiently.

    </p>

    <div className="about-cards">

        <div className="about-card">

            <i className="bi bi-person-workspace"></i>

            <h4>Students</h4>

            <p>

                Build professional profiles, upload resumes,
                apply for jobs, and track placement progress.

            </p>

        </div>

        <div className="about-card">

            <i className="bi bi-building"></i>

            <h4>Recruiters</h4>

            <p>

                Create company profiles, post jobs,
                review applications, and schedule interviews.

            </p>

        </div>

        <div className="about-card">

            <i className="bi bi-briefcase"></i>

            <h4>Placement Officer</h4>

            <p>

                Manage students, companies,
                recruitment drives, and placement activities.

            </p>

        </div>

        <div className="about-card">

            <i className="bi bi-bar-chart"></i>

            <h4>Administrator</h4>

            <p>

                Manage users, monitor the system,
                and oversee the complete placement process.

            </p>

        </div>

    </div>

</section>
{/* Footer */}

<footer className="footer">

    <div className="footer-content">

        <div className="footer-left">

            <h2>

                PlacementHub

            </h2>

            <p>

                PlacementHub is a smart Placement Management System
                developed to simplify campus recruitment. It helps
                students, recruiters, placement officers, and
                administrators manage the entire placement process
                efficiently through one secure platform.

            </p>

            <Link
                to="/login"
                className="footer-btn"
            >

                Get Started

            </Link>

        </div>

        <div className="footer-right">

            <h4>

                Contact

            </h4>

            <p>

                📧 placementhub@gmail.com

            </p>

            <p>

                📞 +91 XXXXX XXXXX

            </p>

            <p>

                📍 Kerala, India

            </p>

        </div>

    </div>

    <div className="footer-bottom">

        © 2026 PlacementHub | Placement Management System

    </div>

</footer>
        </div>

    );

}

export default Home;