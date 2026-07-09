import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white vh-100 p-3"
      style={{ width: "250px" }}
    >
      <h3 className="mb-4">PMS</h3>

      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin"
      >
        Dashboard
      </NavLink>
     <NavLink
    to="/admin/users"
    className="d-block text-white mb-3 text-decoration-none"
>
    User Management
</NavLink>
      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin/students"
      >
        Students
      </NavLink>

      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin/companies"
      >
        Companies
      </NavLink>

      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin/jobs"
      >
        Jobs
      </NavLink>

      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin/applications"
      >
        Applications
      </NavLink>

      <NavLink
        className="d-block text-white mb-3 text-decoration-none"
        to="/admin/interviews"
      >
        Interviews
      </NavLink>
    </div>
  );
}

export default Sidebar;