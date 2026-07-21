import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./style/layout.css";

// ===================== AUTH =====================

import Login from "./assets/pages/Auth/Login";

// ===================== LAYOUTS =====================
import Home from "./assets/pages/Home/Home";
import DashboardLayout from "./assets/layouts/DashboardLayout";
import StudentLayout from "./assets/layouts/StudentLayout";
import RecruiterLayout from "./assets/layouts/RecruiterLayout";
import ForgotPassword from "./assets/pages/Auth/ForgotPassword";
// ===================== DASHBOARDS =====================

import AdminDashboard from "./assets/pages/Admin/Dashboard";
import OfficerDashboard from "./assets/pages/Officer/Dashboard";
import RecruiterDashboard from "./assets/pages/Recruiter/Dashboard";
import StudentDashboard from "./assets/pages/Student/Dashboard";

// ===================== ADMIN =====================

import Students from "./assets/pages/Admin/Students";
import Companies from "./assets/pages/Admin/Companies";
import Jobs from "./assets/pages/Admin/Jobs";
import Applications from "./assets/pages/Admin/Applications";
import Interviews from "./assets/pages/Admin/Interviews";

import UserManagement from "./assets/pages/Admin/UserManagement";
import CreateUser from "./assets/pages/Admin/CreateUser";
import CreateCompany from "./assets/pages/admin/CreateCompany";
import CreateJob from "./assets/pages/Admin/CreateJob";
import EditJob from "./assets/pages/Admin/EditJob";

import ViewApplication from "./assets/pages/Admin/ViewApplication";
import EditApplication from "./assets/pages/Admin/EditApplication";

import CreateInterview from "./assets/pages/Admin/CreateInterview";
import EditInterview from "./assets/pages/Admin/EditInterview";
import ViewInterview from "./assets/pages/Admin/ViewInterview";

// ===================== STUDENT =====================

import Profile from "./assets/pages/Student/Profile";
import StudentJobs from "./assets/pages/Student/Jobs";
import StudentApplications from "./assets/pages/Student/Applications";
import StudentInterviews from "./assets/pages/Student/Interviews";
import StudentInterviewDetails from "./assets/pages/Student/InterviewDetails";

import JobDetails from "./assets/pages/Student/JobDetails";
import ApplicationForm from "./assets/pages/Student/ApplicationForm";
import StudentOfferLetters from "./assets/pages/Student/OfferLetters";

// ===================== RECRUITER =====================

import RecruiterJobs from "./assets/pages/Recruiter/Jobs";
import RecruiterJobDetails from "./assets/pages/Recruiter/JobDetails";
import RecruiterApplications from "./assets/pages/Recruiter/RecruiterApplication"; // <-- CHANGE THIS TO MATCH YOUR FILE NAME
import RecruiterStudentProfile from "./assets/pages/Recruiter/StudentProfile";

import RecruiterCreateJob from "./assets/pages/Recruiter/CreateJob";
import RecruiterEditJob from "./assets/pages/Recruiter/EditJob";

import RecruiterInterviews from "./assets/pages/Recruiter/Interviews";
import RecruiterCreateInterview from "./assets/pages/Recruiter/CreateInterview";
import RecruiterEditInterview from "./assets/pages/Recruiter/EditInterview";
import RecruiterInterviewResult from "./assets/pages/Recruiter/InterviewResult";
import RecruiterInterviewDetails from "./assets/pages/recruiter/InterviewDetails";
import RecruiterCreateCompany from "./assets/pages/Recruiter/CreateCompany";
import RecruiterCompany from "./assets/pages/Recruiter/Company";
import RecruiterEditCompany from "./assets/pages/Recruiter/EditCompany";
import RecruiterOfferLetters from "./assets/pages/Recruiter/OfferLetters";
import RecruiterCreateOffer from "./assets/pages/Recruiter/CreateOfferLetter";

// ===================== officer =====================


import OfficerLayout from "./assets/layouts/OfficerLayout";

import OfficerStudents from "./assets/pages/Officer/Students";
import OfficerCompanies from "./assets/pages/Officer/Companies";
import OfficerJobs from "./assets/pages/Officer/Jobs";
import OfficerJobDetails from "./assets/pages/Officer/JobDetails";
import OfficerJobApplications from "./assets/pages/Officer/JobApplications";
import OfficerApplications from "./assets/pages/Officer/Applications";
import OfficerInterviews from "./assets/pages/Officer/Interviews";
import OfficerInterviewDetails from "./assets/pages/Officer/InterviewDetails";
import OfficerReports from "./assets/pages/Officer/Reports";
import OfficerStudentProfile from "./assets/pages/Officer/StudentProfile";
import OfficerCompanyProfile from "./assets/pages/Officer/CompanyProfile";
import OfficerApplicationDetails from "./assets/pages/Officer/ApplicationDetails";

import Notifications from "./assets/pages/Notifications/Notifications";
import VerifyOTP from "./assets/pages/Auth/VerifyOTP";
import ResetPassword from "./assets/pages/Auth/ResetPassword";

function App() {

    return (

        <BrowserRouter>

    {/* Your Routes */}

    
            <Routes>

                {/* LOGIN */}

                <Route path="/" element={<Home />} />

<Route path="/login" element={<Login />} />
                <Route
    path="/forgot-password"
    element={<ForgotPassword />}
/>
            
            <Route

    path="/verify-otp"

    element={<VerifyOTP />}

/>
    <Route

    path="/reset-password"

    element={<ResetPassword/>}

/>
                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={<DashboardLayout />}
                >

                    <Route index element={<AdminDashboard />} />

                    <Route path="users" element={<UserManagement />} />
                    <Route path="users/create" element={<CreateUser />} />

                    <Route path="students" element={<Students />} />
                    <Route path="companies" element={<Companies />} />
                     <Route path="/admin/companies/create" element={<CreateCompany />} />
                    <Route path="jobs" element={<Jobs />} />
                    <Route path="jobs/create" element={<CreateJob />} />
                    <Route path="jobs/edit/:id" element={<EditJob />} />

                    <Route path="applications" element={<Applications />} />
                    <Route path="applications/view/:id" element={<ViewApplication />} />
                    <Route path="applications/edit/:id" element={<EditApplication />} />

                    <Route path="interviews" element={<Interviews />} />
                    <Route path="interviews/create" element={<CreateInterview />} />
                    <Route path="interviews/edit/:id" element={<EditInterview />} />
                    <Route path="interviews/view/:id" element={<ViewInterview />} />
                     <Route
    path="notifications"
    element={<Notifications />}
/>
                </Route>
{/* ================= officer ================= */}
          <Route
    path="/officer"
    element={<OfficerLayout />}
>

    <Route
        index
        element={<OfficerDashboard />}
    />

    {/* Students */}

    <Route
        path="students"
        element={<OfficerStudents />}
    />

    <Route
        path="students/:id"
        element={<OfficerStudentProfile />}
    />

    {/* Companies */}

    <Route
        path="companies"
        element={<OfficerCompanies />}
    />

    <Route
        path="companies/:id"
        element={<OfficerCompanyProfile />}
    />

    {/* Jobs */}

    <Route
        path="jobs"
        element={<OfficerJobs />}
    />

    <Route
        path="jobs/:id"
        element={<OfficerJobDetails />}
    />

    <Route
        path="jobs/:id/applications"
        element={<OfficerJobApplications />}
    />

    {/* Applications */}

    <Route
        path="applications"
        element={<OfficerApplications />}
    />

    
    {/* Interviews */}

    <Route
        path="interviews"
        element={<OfficerInterviews />}
    />

        <Route
        path="interviews/:id"
        element={<OfficerInterviewDetails />}
    />

    {/* Reports */}

    <Route
        path="reports"
        element={<OfficerReports />}
    />
    <Route
    path="applications/:id"
    element={<OfficerApplicationDetails />}
/>
<Route
    path="notifications"
    element={<Notifications />}
/>
</Route>

                {/* ================= RECRUITER ================= */}

                <Route
                    path="/recruiter"
                    element={<RecruiterLayout />}
                >

                    <Route
                        index
                        element={<RecruiterDashboard />}
                    />

                    <Route
                        path="jobs"
                        element={<RecruiterJobs />}
                    />

                    <Route
                        path="jobs/create"
                        element={<RecruiterCreateJob />}
                    />

                    <Route
                        path="jobs/edit/:id"
                        element={<RecruiterEditJob />}
                    />

                    <Route
                        path="jobs/:id"
                        element={<RecruiterJobDetails />}
                    />

                    <Route
                        path="jobs/:id/applications"
                        element={<RecruiterApplications />}
                    />

                    <Route
                        path="student/:id"
                        element={<RecruiterStudentProfile />}
                    />

                    <Route
                        path="interviews"
                        element={<RecruiterInterviews />}
                    />

                    <Route
    path="interviews/create/:applicationId"
    element={<RecruiterCreateInterview />}
/>

                    <Route
                        path="interviews/edit/:id"
                        element={<RecruiterEditInterview />}
                    />
                  <Route
    path="interviews/:id"
    element={<RecruiterInterviewDetails />}
/>
                    <Route
                        path="interviews/result/:id"
                        element={<RecruiterInterviewResult />}
                    />
                    <Route
    path="company/create"
    element={<RecruiterCreateCompany />}
 />

<Route
    path="company"
    element={<RecruiterCompany />}
 />

<Route
    path="company/edit"
    element={<RecruiterEditCompany />}
 />
 <Route
    path="offers"
    element={<RecruiterOfferLetters />}
/>

<Route
    path="offers/create/:applicationId"
    element={<RecruiterCreateOffer />}
/>
<Route
    path="notifications"
    element={<Notifications />}
/>
                </Route>

                {/* ================= STUDENT ================= */}

                <Route
                    path="/student"
                    element={<StudentLayout />}
                >

                    <Route index element={<StudentDashboard />} />

                    <Route path="profile" element={<Profile />} />

                    <Route path="jobs" element={<StudentJobs />} />

                    <Route path="jobs/:id" element={<JobDetails />} />

                    <Route
                        path="jobs/:id/apply"
                        element={<ApplicationForm />}
                    />

                    <Route
                        path="applications"
                        element={<StudentApplications />}
                    />

                    <Route
    path="interviews"
    element={<StudentInterviews />}
/>

<Route
    path="interviews/:id"
    element={<StudentInterviewDetails />}
/>
<Route
    path="offers"
    element={<StudentOfferLetters />}
/>

                    <Route
                        path="notifications"
                        element={<Notifications />}
                    />
                    <Route
    path="notifications"
    element={<Notifications />}
/>

                </Route>

            </Routes>

            <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
    />



        </BrowserRouter>

    );

}

export default App;