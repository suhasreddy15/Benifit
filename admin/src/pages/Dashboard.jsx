import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users, FolderKanban, FileText, AlertTriangle, Activity } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({ users: {}, projects: 0, pendingApplications: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/admin/stats');
            setStats(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching stats:", error);
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Platform Analytics...</div>;

    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Platform Analytics</h1>
                    <p className="text-slate-500">System overview and real-time metrics.</p>
                </div>
                <div className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold flex items-center gap-2 border border-primary/20">
                    <Activity size={20} /> Systems Operational
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card flex items-center gap-4 bg-white border-slate-200">
                    <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Users size={28} />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black text-slate-900 leading-tight">{stats.users?.clients || 0}</h3>
                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Clients</p>
                    </div>
                </div>

                <div className="card flex items-center gap-4 bg-white border-slate-200">
                    <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center shrink-0">
                        <Users size={28} />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black text-slate-900 leading-tight">{stats.users?.freelancers || 0}</h3>
                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Approved Talent</p>
                    </div>
                </div>

                <div className="card flex items-center gap-4 bg-white border-slate-200">
                    <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                        <FolderKanban size={28} />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black text-slate-900 leading-tight">{stats.projects || 0}</h3>
                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Active Projects</p>
                    </div>
                </div>

                <div className="card flex items-center gap-4 bg-white border-orange-200 shadow-lg">
                    <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shrink-0">
                        <FileText size={28} />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black text-slate-900 leading-tight">{stats.pendingApplications || 0}</h3>
                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Pending Apps</p>
                    </div>
                </div>
            </div>

            {stats.pendingApplications > 0 && (
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
                    <div className="flex items-start gap-4">
                        <AlertTriangle className="text-orange-500 mt-1 shrink-0" size={24} />
                        <div>
                            <h4 className="text-lg font-bold text-orange-900">Action Required</h4>
                            <p className="text-orange-700">There are {stats.pendingApplications} freelancer applications awaiting manual review.</p>
                        </div>
                    </div>
                    <a href="/admin/applications" className="btn bg-orange-500 text-white hover:bg-orange-600 shrink-0 shadow-md">
                        Review Applications
                    </a>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
