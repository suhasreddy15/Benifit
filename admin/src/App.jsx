import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AdminAuthProvider, AdminAuthContext } from './context/AdminAuthContext';

import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Projects from './pages/Projects';
import Applications from './pages/Applications';
import Reports from './pages/Reports';
import AdminSecurity from './pages/AdminSecurity';

const AdminLayout = () => {
  const { admin, loading } = useContext(AdminAuthContext);

  if (loading) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-primary font-bold">Verifying Access...</div>;

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto w-full relative">
        <Outlet />
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AdminAuthProvider>
      <Router>
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/users" element={<Users />} />
            <Route path="/admin/projects" element={<Projects />} />
            <Route path="/admin/applications" element={<Applications />} />
            <Route path="/admin/reports" element={<Reports />} />
            <Route path="/admin/security" element={<AdminSecurity />} />
            <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Routes>
      </Router>
    </AdminAuthProvider>
  );
};

export default App;
