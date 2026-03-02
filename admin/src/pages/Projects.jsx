import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { FolderKanban, Trash2 } from 'lucide-react';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/admin/projects');
            setProjects(data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching projects", err);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this project? Admin action cannot be undone.")) {
            try {
                await api.delete(`/projects/${id}`);
                fetchProjects();
            } catch (err) {
                alert("Failed to delete project");
            }
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Projects...</div>;

    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                        <FolderKanban className="text-primary" /> Project Directory
                    </h1>
                    <p className="text-slate-500 mt-2">Oversee all platform projects and moderate content.</p>
                </div>
            </div>

            <div className="card bg-white shadow-sm border-slate-200 p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-bold">Project Info</th>
                                <th className="px-6 py-4 font-bold">Client</th>
                                <th className="px-6 py-4 font-bold">Budget</th>
                                <th className="px-6 py-4 font-bold">Status</th>
                                <th className="px-6 py-4 font-bold text-right">Moderation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((proj) => (
                                <tr key={proj._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-900 text-base mb-1">{proj.title}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {proj.requiredSkills.map((s, i) => (
                                                <span key={i} className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {proj.clientId?.name || 'Unknown User'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-black text-slate-900">${proj.finalBudget || proj.budget}</span>
                                        {proj.finalBudget && proj.finalBudget !== proj.budget && (
                                            <p className="text-[10px] text-slate-500 line-through mt-0.5">Orig: ${proj.budget}</p>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${proj.status === 'open' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' :
                                            proj.status === 'in-progress' ? 'bg-orange-100 text-orange-700 border-orange-200' :
                                                'bg-slate-100 text-slate-700 border-slate-200'
                                            }`}>
                                            {proj.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => handleDelete(proj._id)} className="btn bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold inline-flex items-center gap-2 p-2" title="Delete Project">
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Projects;
