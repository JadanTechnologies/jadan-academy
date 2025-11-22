
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { UserRole } from './types';

// Public Pages
import HomePage from './pages/public/HomePage';
import LoginPage from './pages/auth/LoginPage';
import ResultCheckerPage from './pages/public/ResultCheckerPage';
import AdmissionPage from './pages/public/AdmissionPage';
import AdmissionStatusPage from './pages/public/AdmissionStatusPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';

// Layout
import DashboardLayout from './components/layout/DashboardLayout';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageStudents from './pages/admin/ManageStudents';
import ManageTeachers from './pages/admin/ManageTeachers';
import ManageResults from './pages/admin/ManageResults';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import EnterResults from './pages/teacher/EnterResults';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import ViewResults from './pages/student/ViewResults';

// Parent Pages
import ParentDashboard from './pages/parent/ParentDashboard';
import ChildResults from './pages/parent/ChildResults';


const AppRoutes: React.FC = () => {
    const { user } = useAuth();

    const renderDashboard = () => {
        if (!user) return <Navigate to="/login" />;
        
        const dashboardRoutes = (
             <Routes>
                {user.role === UserRole.Admin && (
                    <>
                        <Route path="/" element={<AdminDashboard />} />
                        <Route path="/manage-students" element={<ManageStudents />} />
                        <Route path="/manage-teachers" element={<ManageTeachers />} />
                        <Route path="/manage-results" element={<ManageResults />} />
                    </>
                )}
                {user.role === UserRole.Teacher && (
                     <>
                        <Route path="/" element={<TeacherDashboard />} />
                        <Route path="/enter-results" element={<EnterResults />} />
                    </>
                )}
                {user.role === UserRole.Student && (
                    <>
                        <Route path="/" element={<StudentDashboard />} />
                        <Route path="/results" element={<ViewResults />} />
                    </>
                )}
                {user.role === UserRole.Parent && (
                     <>
                        <Route path="/" element={<ParentDashboard />} />
                        <Route path="/child-results" element={<ChildResults />} />
                    </>
                )}
                <Route path="*" element={<Navigate to="/" />} />
             </Routes>
        );

        return <DashboardLayout>{dashboardRoutes}</DashboardLayout>
    };

    return (
        <Routes>
            <Route path="/home" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admission" element={<AdmissionPage />} />
            <Route path="/admission-status" element={<AdmissionStatusPage />} />
            <Route path="/result-checker" element={<ResultCheckerPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route path="/*" element={user ? renderDashboard() : <Navigate to="/home" />} />
        </Routes>
    );
}


const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
