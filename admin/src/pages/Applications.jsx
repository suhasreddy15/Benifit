import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { CheckCircle, XCircle, Search, FileText } from 'lucide-react';

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const { data } = await api.get('/admin/applications');
            setApplications(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleApprove = async (id, name) => {
        try {
            const { data } = await api.put(`/admin/approve/${id}`);
            alert(`SUCCESS! Freelancer Approved.\n\nThe system has generated a temporary password for ${name}:\n\nPassword: ${data.temporaryPassword}\n\nPlease copy and email this password to the freelancer so they can log in.`);
            fetchApplications();
        } catch (err) {
            alert('Error approving application: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleReject = async (id) => {
        try {
            await api.put(`/admin/reject/${id}`);
            fetchApplications();
        } catch (err) {
            alert('Error rejecting application');
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Applications...</div>;

    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                        <FileText className="text-primary" /> Review Applications
                    </h1>
                    <p className="text-slate-500 mt-2">Approve or reject pending freelancer applications.</p>
                </div>
                <button
                    onClick={fetchApplications}
                    className="btn bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm font-bold flex items-center gap-2 px-4 py-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
                    Refresh Data
                </button>
            </div>

            <div className="card bg-white shadow-sm border-slate-200 p-0 overflow-hidden">
                {applications.length === 0 ? (
                    <div className="p-16 text-center text-slate-400 font-medium flex flex-col items-center">
                        <CheckCircle size={48} className="mb-4 text-emerald-400" />
                        No pending applications found. You're all caught up!
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 font-bold">Applicant Name</th>
                                    <th className="px-6 py-4 font-bold">Skills</th>
                                    <th className="px-6 py-4 font-bold">Experience</th>
                                    <th className="px-6 py-4 font-bold">Status</th>
                                    <th className="px-6 py-4 font-bold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-900 text-base">{app.name}</p>
                                            <p className="text-slate-400 text-xs mt-1">{app.email}</p>
                                            {app.resume && (
                                                <a href={`http://localhost:5000${app.resume}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-hover text-xs font-semibold inline-flex items-center gap-1 mt-2 bg-primary/10 px-2 py-1 rounded w-fit">
                                                    <FileText size={12} /> View Resume
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {app.skill && Array.isArray(app.skill) && app.skill.map((s, i) => (
                                                    <span key={i} className="bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded text-xs font-medium">
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium">{app.experience}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${app.status === 'pending' ? 'bg-orange-100 text-orange-600 border-orange-200' :
                                                app.status === 'approved' ? 'bg-emerald-100 text-emerald-600 border-emerald-200' :
                                                    'bg-red-100 text-red-600 border-red-200'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            {app.status === 'pending' ? (
                                                <>
                                                    <button onClick={() => handleApprove(app._id, app.name)} className="btn bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm font-bold text-xs px-3 py-1.5 inline-flex items-center gap-1">
                                                        Approve
                                                    </button>
                                                    <button onClick={() => handleReject(app._id)} className="btn bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs px-3 py-1.5 inline-flex items-center gap-1">
                                                        Reject
                                                    </button>
                                                </>
                                            ) : (
                                                <span className="text-slate-400 italic font-medium px-4">Reviewed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Applications;
