import { Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import DepartmentsPage from "./pages/DepartmentsPage";
import PublicDashboardPage from "./pages/PublicDashboardPage";
import FAQPage from "./pages/FAQPage";
import HelpPage from "./pages/HelpPage";
import LoginPage from "./pages/LoginPage";
import AuthorityLoginPage from "./pages/AuthorityLoginPage";
import RegisterPage from "./pages/RegisterPage";
import CitizenDashboardPage from "./pages/CitizenDashboardPage";
import SubmitGrievancePage from "./pages/SubmitGrievancePage";
import MyComplaintsPage from "./pages/MyComplaintsPage";
import ComplaintDetailsPage from "./pages/ComplaintDetailsPage";
import TrackComplaintPage from "./pages/TrackComplaintPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import FeedbackPage from "./pages/FeedbackPage";
import AuthorityDashboardPage from "./pages/AuthorityDashboardPage";
import AssignedComplaintsPage from "./pages/AssignedComplaintsPage";
import AuthorityComplaintDetailsPage from "./pages/AuthorityComplaintDetailsPage";
import UpdateComplaintStatusPage from "./pages/UpdateComplaintStatusPage";
import EscalationsPage from "./pages/EscalationsPage";
import DepartmentAnalyticsPage from "./pages/DepartmentAnalyticsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminComplaintsPage from "./pages/AdminComplaintsPage";
import AdminDepartmentsPage from "./pages/AdminDepartmentsPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import EscalationManagementPage from "./pages/EscalationManagementPage";
import AdminAnalyticsPage from "./pages/AdminAnalyticsPage";
import SystemSettingsPage from "./pages/SystemSettingsPage";

export default function App() {
  const [language, setLanguage] = useState<"en" | "hi">("en");

  return (
    <Routes>
      <Route element={<AppLayout language={language} setLanguage={setLanguage} />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/transparency" element={<PublicDashboardPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/authority-login" element={<AuthorityLoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/dashboard" element={<ProtectedRoute roles={["citizen"]}><CitizenDashboardPage /></ProtectedRoute>} />
        <Route path="/submit" element={<ProtectedRoute roles={["citizen", "admin"]}><SubmitGrievancePage /></ProtectedRoute>} />
        <Route path="/my-complaints" element={<ProtectedRoute roles={["citizen"]}><MyComplaintsPage /></ProtectedRoute>} />
        <Route path="/complaints/:id" element={<ProtectedRoute><ComplaintDetailsPage /></ProtectedRoute>} />
        <Route path="/track" element={<TrackComplaintPage />} />
        <Route path="/track/:id" element={<TrackComplaintPage />} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/feedback" element={<ProtectedRoute roles={["citizen"]}><FeedbackPage /></ProtectedRoute>} />

        <Route path="/authority" element={<ProtectedRoute roles={["authority"]}><AuthorityDashboardPage /></ProtectedRoute>} />
        <Route path="/authority/assigned" element={<ProtectedRoute roles={["authority"]}><AssignedComplaintsPage /></ProtectedRoute>} />
        <Route path="/authority/complaints/:id" element={<ProtectedRoute roles={["authority"]}><AuthorityComplaintDetailsPage /></ProtectedRoute>} />
        <Route path="/authority/update/:id" element={<ProtectedRoute roles={["authority"]}><UpdateComplaintStatusPage /></ProtectedRoute>} />
        <Route path="/authority/escalations" element={<ProtectedRoute roles={["authority"]}><EscalationsPage /></ProtectedRoute>} />
        <Route path="/authority/analytics" element={<ProtectedRoute roles={["authority"]}><DepartmentAnalyticsPage /></ProtectedRoute>} />

        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="/admin/complaints" element={<ProtectedRoute roles={["admin"]}><AdminComplaintsPage /></ProtectedRoute>} />
        <Route path="/admin/departments" element={<ProtectedRoute roles={["admin"]}><AdminDepartmentsPage /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><AdminUsersPage /></ProtectedRoute>} />
        <Route path="/admin/escalations" element={<ProtectedRoute roles={["admin"]}><EscalationManagementPage /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute roles={["admin"]}><AdminAnalyticsPage /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute roles={["admin"]}><SystemSettingsPage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
