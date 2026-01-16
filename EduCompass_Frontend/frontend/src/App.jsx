import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/LoginForm.jsx";
import SignupForm from "./components/SignupForm.jsx";
import ResetPasswordForm from "./components/ResetPasswordForm.jsx";
import ForgotPasswordForm from "./components/ForgotPasswordForm.jsx";
import UserLayout from "./layouts/UserLayout.jsx";
import UserProfileLayout from "./layouts/UserProfileLayout.jsx";
import NormalUserRoute from "./layouts/NormalUserRoute.jsx";
import PublicRoute from "./layouts/PublicRoute.jsx";
import AdminRoute from "./layouts/AdminRoute.jsx"; 
import ScholarshipDetailsPage from "./pages/ScholarshipDetailsPage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import UniversitiesPage from "./pages/UniversitiesPage.jsx";
import UniversityDetailPage from "./pages/UniversityDetailPage.jsx";
import ComparePage from "./pages/ComparePage.jsx";
import ScholarshipsPage from "./pages/ScholarshipsPage.jsx";
import FloatingComparePanel from "./components/FloatingComparePanel.jsx";
import CoursesPage from "./pages/CoursesPage.jsx";
import FAQPage from "./pages/FaqPage.jsx";

// NEW ADMIN IMPORTS
import AdminLayout from "./layouts/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminUniversities from "./pages/admin/AdminUniversities.jsx";
import AdminScholarships from "./pages/admin/AdminScholarships.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";

// NEW HELP & LEGAL PAGES
import HelpPage from "./pages/HelpPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import TermsOfServicePage from "./pages/TermsOfServicePage.jsx";

export default function App() {
  return (
    <>
      <FloatingComparePanel />

      {/* Public Routes */}
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
          <Route path="/universities/:id" element={<UniversityDetailPage />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route path="/scholarships/:id" element={<ScholarshipDetailsPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/faq" element={<FAQPage />} />
          
          {/* NEW: Help & Legal Routes */}
          <Route path="/help" element={<HelpPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        </Route>

        {/* Auth Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/forgot-password" element={<ForgotPasswordForm />} />
          <Route path="/reset-password/:token" element={<ResetPasswordForm />} />
        </Route>

        {/* Protected User Routes */}
        <Route element={<NormalUserRoute />}>
          <Route path="/profile/*" element={<UserProfileLayout />} />
        </Route>

        {/* NEW: Admin Routes */}
        <Route element={<AdminRoute/>}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="universities" element={<AdminUniversities />} />
            <Route path="scholarships" element={<AdminScholarships />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        {/* Legacy redirects */}
        <Route element={<PublicRoute />}>
          <Route path="/auth/login" element={<Navigate to="/login" />} />
          <Route path="/auth/signup" element={<Navigate to="/signup" />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
                <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
                <a
                  href="/"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                  Go Home
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </>
  );
}