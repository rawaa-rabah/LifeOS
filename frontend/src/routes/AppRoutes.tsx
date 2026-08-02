import { Routes, Route } from "react-router-dom";
import LandingPage from "../pages/Landing/LandingPage";
import SignupPage from "../pages/Auth/SignupPage";
import LoginPage from "../pages/Auth/LoginPage";
import DashboardLayout from "../components/layout/DashboardLayout";
import Overview from "../pages/Dashboard/Overview";
import Tasks from "../pages/Dashboard/Tasks";
import Projects from "../pages/Dashboard/Projects";
import Notes from "../pages/Dashboard/Notes";
import AIAssistant from "../pages/Dashboard/AIAssistant";
import Analytics from "../pages/Dashboard/Analytics";
import Settings from "../pages/Dashboard/Settings";
import ProtectedRoute from "./ProtectedRoute";
import ProjectDetail from "../pages/Dashboard/ProjectDetail";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="projects" element={<Projects />} />
        <Route path="notes" element={<Notes />} />
        <Route path="ai" element={<AIAssistant />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />


        <Route path="projects/:id" element={<ProjectDetail />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;