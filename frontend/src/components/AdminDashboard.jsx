import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { CheckCircle, XCircle, Users, Briefcase, FileText, Activity, LayoutDashboard, Database, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview'); // overview, applications, users
    const [stats, setStats] = useState({ users: {}, projects: 0, pendingApplications: 0 });
    const [applications, setApplications] = useState([]);
    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [usersError, setUsersError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (activeTab === 'users') {
            fetchUsers();
        }
    }, [activeTab]);

    const fetchData = async () => {
        try {
            const { data: statsData } = await api.get('/admin/stats');
            setStats(statsData);

            const { data: appsData } = await api.get('/admin/applications');
            setApplications(appsData);
            setLoading(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Error fetching admin data');
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        setLoadingUsers(true);
        setUsersError(null);
        try {
            const { data } = await api.get('/admin/users');
            setUsers(data);
        } catch (err) {
            setUsersError(err.response?.data?.message || 'Error fetching users');
        } finally {
            setLoadingUsers(false);
        }
    };

    const handleApprove = async (id) => {
        try {
            await api.put(`/admin/approve/${id}`);
            fetchData(); // Refresh data
        } catch (err) {
            alert(err.response?.data?.message || 'Error approving application');
        }
    };

    const handleReject = async (id) => {
        try {
            await api.put(`/admin/reject/${id}`);
            fetchData(); // Refresh data
        } catch (err) {
            alert(err.response?.data?.message || 'Error rejecting application');
        }
    };

    if (loading) return (
        <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
    );

    if (error) return <div className="p-6 bg-error/10 text-error rounded-xl border border-error/20">{error}</div>;

    return (
        <div className="flex flex-col md:flex-row gap-8 min-h-[70vh]">
            {/* Admin Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="glass-card p-4 sticky top-28 flex flex-col gap-2">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'overview' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Activity size={20} /> Platform Stats
                    </button>

                    <button
                        onClick={() => setActiveTab('applications')}
                        className={`w-full text-left flex items-center justify-between px-4 py-3 rounded-xl transition-all ${activeTab === 'applications' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <div className="flex items-center gap-3"><FileText size={20} /> Applications</div>
                        {stats.pendingApplications > 0 && <span className="bg-amber-400 text-black px-2 py-0.5 rounded-full text-xs font-bold">{stats.pendingApplications}</span>}
                    </button>

                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'users' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Users size={20} /> Manage Users
                    </button>
                </div>
            </div>

            <div className="flex-1 w-full bg-white/5 border border-border-subtle rounded-2xl p-6 backdrop-blur-sm relative">
                {activeTab === 'overview' && (
                    <div className="animate-in fade-in duration-500">
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Activity className="text-secondary" /> Analytics Overview
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div className="glass-card flex items-center gap-4 bg-primary/5 hover:bg-primary/10 transition-colors border-primary/20">
                                <div className="p-4 bg-primary/20 rounded-xl"><Users size={32} className="text-primary" /></div>
                                <div>
                                    <h3 className="text-3xl font-black">{stats.users?.clients || 0}</h3>
                                    <p className="text-text-muted text-sm font-medium uppercase tracking-wider">Total Clients</p>
                                </div>
                            </div>

                            <div className="glass-card flex items-center gap-4 bg-secondary/5 hover:bg-secondary/10 transition-colors border-secondary/20">
                                <div className="p-4 bg-secondary/20 rounded-xl"><Briefcase size={32} className="text-secondary" /></div>
                                <div>
                                    <h3 className="text-3xl font-black">{stats.users?.freelancers || 0}</h3>
                                    <p className="text-text-muted text-sm font-medium uppercase tracking-wider">Approved Freelancers</p>
                                </div>
                            </div>

                            <div className="glass-card flex items-center gap-4 bg-success/5 hover:bg-success/10 transition-colors border-success/20">
                                <div className="p-4 bg-success/20 rounded-xl"><Database size={32} className="text-success" /></div>
                                <div>
                                    <h3 className="text-3xl font-black">{stats.projects || 0}</h3>
                                    <p className="text-text-muted text-sm font-medium uppercase tracking-wider">Active Projects</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card border-none bg-black/20 p-8">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><ShieldAlert className="text-amber-400" /> Action Required</h3>
                            <p className="text-text-muted mb-6">
                                There are <strong className="text-white">{stats.pendingApplications || 0}</strong> freelancer applications waiting for manual review.
                            </p>
                            <button onClick={() => setActiveTab('applications')} className="btn btn-primary px-8 shadow-lg bg-gradient-to-r from-amber-500 to-amber-600">
                                Review Now
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'applications' && (
                    <div className="animate-in fade-in duration-500">
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <FileText className="text-amber-400" /> Freelancer Applications
                        </h2>

                        {applications.length === 0 ? (
                            <p className="text-text-muted text-center py-12">No pending applications found.</p>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {applications.map((app) => (
                                    <div key={app._id} className="glass-card flex flex-col p-6 hover:border-amber-400/30 transition-colors">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold">{app.name}</h3>
                                                <a href={`mailto:${app.email}`} className="text-primary hover:underline text-sm">{app.email}</a>
                                            </div>
                                            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${app.status === 'pending' ? 'bg-amber-400/20 text-amber-400 border-amber-400/30' :
                                                    app.status === 'approved' ? 'bg-success/20 text-success border-success/30' :
                                                        'bg-error/20 text-error border-error/30'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </div>

                                        <div className="mb-4">
                                            <span className="text-text-muted text-sm block mb-1">Experience:</span>
                                            <span className="font-semibold">{app.experience}</span>
                                        </div>

                                        <div className="mb-4">
                                            <span className="text-text-muted text-sm block mb-2">Skills:</span>
                                            <div className="flex gap-2 flex-wrap">
                                                {Array.isArray(app.skill) && app.skill.length > 0 ? (
                                                    app.skill.map((s, idx) => (
                                                        <span key={idx} className="bg-white/10 px-2 py-1 rounded text-xs">
                                                            {s}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-xs text-text-muted italic">No skills listed</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mb-6 flex-grow">
                                            <span className="text-text-muted text-sm block mb-1">Bio:</span>
                                            <p className="text-sm italic text-white/80 p-3 bg-black/20 rounded-lg border border-white/5">"{app.bio}"</p>
                                        </div>

                                        {app.status === 'pending' && (
                                            <div className="flex gap-4 pt-4 border-t border-border-subtle font-medium mt-auto">
                                                <button
                                                    onClick={() => handleApprove(app._id)}
                                                    className="flex-1 btn bg-success hover:bg-success border border-success/50 text-white shadow-lg hover:-translate-y-1"
                                                >
                                                    <CheckCircle size={18} className="mr-2" /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(app._id)}
                                                    className="flex-1 btn bg-transparent border border-error/30 text-error hover:bg-error/10 hover:-translate-y-1"
                                                >
                                                    <XCircle size={18} className="mr-2" /> Reject
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="animate-in fade-in duration-500">
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <Users className="text-primary" /> Active Platform Users
                        </h2>
                        {loadingUsers ? (
                            <div className="py-12 text-center text-text-muted">Loading users...</div>
                        ) : usersError ? (
                            <div className="p-4 bg-error/10 text-error rounded-xl border border-error/20">{usersError}</div>
                        ) : users.length === 0 ? (
                            <div className="glass-card text-center py-16">
                                <Users className="mx-auto text-text-muted mb-4" size={48} />
                                <p className="text-lg text-white">No users found.</p>
                            </div>
                        ) : (
                            <div className="glass-card overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="text-xs text-text-muted uppercase bg-white/5 border-b border-border-subtle">
                                            <tr>
                                                <th className="px-6 py-4 font-bold">Name</th>
                                                <th className="px-6 py-4 font-bold">Email</th>
                                                <th className="px-6 py-4 font-bold">Role</th>
                                                <th className="px-6 py-4 font-bold">Joined</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((u) => (
                                                <tr key={u._id} className="border-b border-border-subtle hover:bg-white/5 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                                                {u?.name ? u.name.charAt(0).toUpperCase() : '?'}
                                                            </div>
                                                            <span className="font-semibold text-white">{u?.name || 'Unknown'}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-text-muted">{u?.email || '—'}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full border ${
                                                            u?.role === 'admin' ? 'bg-purple-500/20 text-purple-300 border-purple-500/30' :
                                                            u?.role === 'client' ? 'bg-primary/20 text-primary border-primary/30' :
                                                            'bg-secondary/20 text-secondary border-secondary/30'
                                                        }`}>
                                                            {u?.role || '—'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-text-muted">
                                                        {u?.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
