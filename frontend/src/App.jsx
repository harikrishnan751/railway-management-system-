import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { NotificationProvider } from './context/NotificationContext';

import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';
import Chatbot from './components/common/Chatbot';

import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import PassengerDashboard from './pages/Passenger/PassengerDashboard';
import PoliceDashboard from './pages/Police/PoliceDashboard';
import StationMasterDashboard from './pages/StationMaster/StationMasterDashboard';
import AdminDashboard from './pages/Admin/AdminDashboard';
import ComplaintForm from './pages/Complaint/ComplaintForm';
import ComplaintHistory from './pages/Complaint/ComplaintHistory';
import ComplaintDetails from './pages/Complaint/ComplaintDetails';
import SOSPage from './pages/Emergency/SOSPage';
import FeedbackPage from './pages/Feedback/FeedbackPage';
import AnalyticsPage from './pages/Analytics/AnalyticsPage';
import ReportsPage from './pages/Reports/ReportsPage';
import NotificationsPage from './pages/Notifications/NotificationsPage';
import SettingsPage from './pages/Settings/SettingsPage';
import ProfilePage from './pages/Profile/ProfilePage';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={`/dashboard/${user.role}`} replace />;
  return children;
};

const DashboardLayoutWrapper = ({ children }) => {
  const { user } = useAuth();
  return (
    <div className="dashboard-layout">
      {user && <Sidebar />}
      <main className="main-content">{children}</main>
    </div>
  );
};

function AppRoutes() {
  return (
    <div className="app-container">
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Dashboard Routes with Sidebar Layout */}
        <Route
          path="/dashboard/passenger"
          element={
            <DashboardLayoutWrapper>
              <PassengerDashboard />
            </DashboardLayoutWrapper>
          }
        />
        <Route
          path="/dashboard/police"
          element={
            <DashboardLayoutWrapper>
              <PoliceDashboard />
            </DashboardLayoutWrapper>
          }
        />
        <Route
          path="/dashboard/station_master"
          element={
            <DashboardLayoutWrapper>
              <StationMasterDashboard />
            </DashboardLayoutWrapper>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <DashboardLayoutWrapper>
              <AdminDashboard />
            </DashboardLayoutWrapper>
          }
        />

        {/* Application Feature Routes */}
        <Route path="/complaint/new" element={<DashboardLayoutWrapper><ComplaintForm /></DashboardLayoutWrapper>} />
        <Route path="/complaints" element={<DashboardLayoutWrapper><ComplaintHistory /></DashboardLayoutWrapper>} />
        <Route path="/complaint/:id" element={<DashboardLayoutWrapper><ComplaintDetails /></DashboardLayoutWrapper>} />
        <Route path="/sos" element={<DashboardLayoutWrapper><SOSPage /></DashboardLayoutWrapper>} />
        <Route path="/feedback" element={<DashboardLayoutWrapper><FeedbackPage /></DashboardLayoutWrapper>} />
        <Route path="/analytics" element={<DashboardLayoutWrapper><AnalyticsPage /></DashboardLayoutWrapper>} />
        <Route path="/reports" element={<DashboardLayoutWrapper><ReportsPage /></DashboardLayoutWrapper>} />
        <Route path="/notifications" element={<DashboardLayoutWrapper><NotificationsPage /></DashboardLayoutWrapper>} />
        <Route path="/settings" element={<DashboardLayoutWrapper><SettingsPage /></DashboardLayoutWrapper>} />
        <Route path="/profile" element={<DashboardLayoutWrapper><ProfilePage /></DashboardLayoutWrapper>} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Chatbot />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <NotificationProvider>
          <Router>
            <AppRoutes />
          </Router>
        </NotificationProvider>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
