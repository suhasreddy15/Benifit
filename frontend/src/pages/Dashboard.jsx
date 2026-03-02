import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import AdminDashboard from '../components/AdminDashboard';
import ClientDashboard from '../components/ClientDashboard';
import FreelancerDashboard from '../components/FreelancerDashboard';

const Dashboard = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto w-full pb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-border-subtle gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
                    <p className="text-text-muted">
                        Welcome back, <span className="text-white font-semibold">{user.name}</span>
                    </p>
                </div>
                <span className="capitalize px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/30 font-semibold text-sm shadow-lg">
                    {user.role} Dashboard
                </span>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Container (optional visual container, here we just use the role components taking full space or adding their own sidebars) */}
                <div className="w-full">
                    {user.role === 'admin' && <AdminDashboard />}
                    {user.role === 'client' && <ClientDashboard />}
                    {user.role === 'freelancer' && <FreelancerDashboard />}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
