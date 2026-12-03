import { Routes, Route } from "react-router-dom";

/* ================= Public Pages ================= */

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Jobs from "./pages/Jobs";

/* ================= Student Dashboard ================= */

import DashboardLayout from "./components/dashboard/DashboardLayout";

import DashboardHome from "./pages/student/DashboardHome";
import ResumePage from "./pages/student/ResumePage";
import JobsPage from "./pages/student/JobsPage";
import ApplicationsPage from "./pages/student/ApplicationsPage";
import InterviewPage from "./pages/student/InterviewPage";
import StartInterview from "./pages/student/StartInterview";
import InterviewQuestions from "./pages/student/InterviewQuestions";
import InterviewResult from "./pages/student/InterviewResult";

/* ================= Recruiter Dashboard ================= */

import RecruiterLayout from "./components/recruiter/RecruiterLayout";

import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import PostJob from "./pages/recruiter/PostJob";
import ManageJobs from "./pages/recruiter/ManageJobs";
import RecruiterApplications from "./pages/recruiter/Applications";
import CandidateDetails from "./pages/recruiter/CandidateDetails";
import InterviewResults from "./pages/recruiter/InterviewResults";
import RecruiterProfile from "./pages/recruiter/RecruiterProfile";
import EditJob from "./pages/recruiter/EditJob";

function App() {
  return (
    <Routes>

      {/* ================= Public Routes ================= */}

      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/jobs" element={<Jobs />} />


      {/* ================= Student Dashboard ================= */}

      <Route
        path="/dashboard/student"
        element={<DashboardLayout />}
      >
        <Route
          index
          element={<DashboardHome />}
        />

        <Route
          path="resume"
          element={<ResumePage />}
        />

        <Route
          path="jobs"
          element={<JobsPage />}
        />

        <Route
          path="applications"
          element={<ApplicationsPage />}
        />

        <Route
          path="interview"
          element={<InterviewPage />}
        />

        <Route
          path="interview/start/:jobId"
          element={<StartInterview />}
        />

        <Route
          path="interview/:interviewId"
          element={<InterviewQuestions />}
        />

        <Route
          path="interview/result/:interviewId"
          element={<InterviewResult />}
        />
      </Route>

      {/* ================= Recruiter Dashboard ================= */}

      <Route
        path="/dashboard/recruiter"
        element={<RecruiterLayout />}
      >
        <Route
          index
          element={<RecruiterDashboard />}
        />

        <Route
          path="post-job"
          element={<PostJob />}
        />

        <Route
          path="jobs"
          element={<ManageJobs />}
        />

        <Route
          path="applications"
          element={<RecruiterApplications />}
        />

            <Route
           path="candidate/:id"
          element={<CandidateDetails />}
           />

        <Route
          path="interviews"
          element={<InterviewResults />}
        />

        <Route
          path="profile"
          element={<RecruiterProfile />}
        />

        <Route
        path="edit-job/:id"
        element={<EditJob />}
        />
      </Route>

    </Routes>
  );
}

export default App;