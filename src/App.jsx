import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth
import Login from "./assets/pages/Auth/Login";

// Layouts
import AdminLayout from "./assets/layouts/AdminLayout";

// Dashboards
import AdminDashboard from "./assets/pages/Admin/Dashboard";
import OfficerDashboard from "./assets/pages/Officer/Dashboard";
import RecruiterDashboard from "./assets/pages/Recruiter/Dashboard";
import StudentDashboard from "./assets/pages/Student/Dashboard";

// Admin Pages
import Students from "./assets/pages/Admin/Students";
import Companies from "./assets/pages/Admin/Companies";
import Jobs from "./assets/pages/Admin/Jobs";
import Applications from "./assets/pages/Admin/Applications";
import Interviews from "./assets/pages/Admin/Interviews";
import UserManagement from "./assets/pages/Admin/UserManagement";
import CreateUser from "./assets/pages/Admin/CreateUser";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="companies" element={<Companies />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="applications" element={<Applications />} />
          <Route path="interviews" element={<Interviews />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="users/create" element={<CreateUser />} />
        </Route>

        {/* Officer */}
        <Route path="/officer" element={<OfficerDashboard />} />

        {/* Recruiter */}
        <Route path="/recruiter" element={<RecruiterDashboard />} />

        {/* Student */}
        <Route path="/student" element={<StudentDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;