import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Plus, Folder, Layout, Inbox, Trash2, Eye, Activity, CheckCircle } from 'lucide-react';

const ClientDashboard = () => {
    const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'post' | 'messages'
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [newProject, setNewProject] = useState({
        title: '',
        description: '',
        budget: '',
        requiredSkills: ''
    });

    const [proposalModalProject, setProposalModalProject] = useState(null);
    const [proposals, setProposals] = useState([]);
    const [loadingProposals, setLoadingProposals] = useState(false);
    const [proposalError, setProposalError] = useState('');
    const [proposalCounts, setProposalCounts] = useState({});
    const [updatingProposalId, setUpdatingProposalId] = useState(null);
    const [updateText, setUpdateText] = useState({});
    const [updateImage, setUpdateImage] = useState({});
    const [sendingUpdate, setSendingUpdate] = useState(false);

    const [activeProjects, setActiveProjects] = useState([]);
    const [loadingActive, setLoadingActive] = useState(false);

    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/projects');
            const userStr = localStorage.getItem('user');
            const userId = userStr ? JSON.parse(userStr)._id : null;

            const filtered = data.filter(p => p.clientId._id === userId);
            setProjects(filtered);
            setLoading(false);
        } catch (err) {
            setError('Error fetching projects');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    useEffect(() => {
        if (activeTab === 'active') {
            fetchActiveProjects();
        }
    }, [activeTab]);

    const fetchActiveProjects = async () => {
        setLoadingActive(true);
        try {
            const { data } = await api.get('/projects/my-active');
            setActiveProjects(data);
        } catch (err) {
            console.error('Error fetching active projects', err);
        } finally {
            setLoadingActive(false);
        }
    };

    const handlePostProject = async (e) => {
        e.preventDefault();
        try {
            await api.post('/projects', {
                ...newProject,
                budget: Number(newProject.budget),
                requiredSkills: newProject.requiredSkills.split(',').map(s => s.trim())
            });
            setNewProject({ title: '', description: '', budget: '', requiredSkills: '' });
            fetchProjects();
            setActiveTab('projects');
        } catch (err) {
            alert(err.response?.data?.message || 'Error posting project');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/projects/${id}`);
                fetchProjects();
            } catch (err) {
                alert('Error deleting project');
            }
        }
    };

    const handleViewProposals = async (projectId) => {
        setProposalError('');
        setLoadingProposals(true);

        const project = projects.find(p => p._id === projectId) || null;
        setProposalModalProject(project);

        try {
            const { data } = await api.get(`/proposals/${projectId}`);
            setProposals(data);
            setProposalCounts(prev => ({ ...prev, [projectId]: data.length }));
        } catch (err) {
            setProposalError(err.response?.data?.message || 'Error fetching proposals');
            setProposals([]);
        } finally {
            setLoadingProposals(false);
        }
    };

    const handleUpdateProposalStatus = async (proposalId, action, extra = {}) => {
        setUpdatingProposalId(proposalId);
        try {
            const { data } =
                action === 'counter'
                    ? await api.patch(`/proposals/${proposalId}/counter`, extra)
                    : await api.patch(`/proposals/${proposalId}/${action}`);

            setProposals(prev =>
                prev.map((p) => (p._id === proposalId ? data : p))
            );
        } catch (err) {
            alert(err.response?.data?.message || 'Error updating proposal');
        } finally {
            setUpdatingProposalId(null);
            fetchActiveProjects(); // refresh in case it was accepted
        }
    };

    const handleMarkComplete = async (projectId) => {
        if (!window.confirm("Are you sure you want to mark this project as completed?")) return;
        try {
            await api.patch(`/projects/${projectId}/complete`);
            fetchActiveProjects();
        } catch (err) {
            alert('Error marking project as complete');
        }
    };

    const handleAddUpdate = async (projectId) => {
        const text = updateText[projectId];
        const image = updateImage[projectId];
        if (!text && !image) return;

        setSendingUpdate(true);
        try {
            const formData = new FormData();
            if (text) formData.append('text', text);
            if (image) formData.append('image', image);

            await api.post(`/projects/${projectId}/updates`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setUpdateText({ ...updateText, [projectId]: '' });
            setUpdateImage({ ...updateImage, [projectId]: null });
            fetchActiveProjects();
        } catch (err) {
            alert('Error adding update');
        } finally {
            setSendingUpdate(false);
        }
    };

    return (
        <div className="flex flex-col md:flex-row gap-8 min-h-[70vh]">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="glass-card p-4 sticky top-28 flex flex-col gap-2">
                    <button
                        onClick={() => setActiveTab('projects')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'projects' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Folder size={20} /> My Projects
                    </button>
                    <button
                        onClick={() => setActiveTab('post')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'post' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Plus size={20} /> Post Project
                    </button>
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'active' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Activity size={20} /> Active Work
                    </button>
                    <div className="h-px bg-border-subtle my-2" />
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'messages' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Inbox size={20} /> Messages
                        <span className="ml-auto bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs font-bold">0</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 w-full relative">
                {activeTab === 'messages' ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Inbox className="text-primary" /> Messages
                        </h2>
                        <div className="glass-card text-center py-16">
                            <p className="text-lg text-white mb-2">Messaging is not yet implemented.</p>
                            <p className="text-text-muted text-sm">
                                For now, manage freelancer interest via project proposals.
                            </p>
                        </div>
                    </div>
                ) : activeTab === 'post' ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Plus className="text-primary" /> Post New Project
                        </h2>
                        <div className="glass-card">
                            <form onSubmit={handlePostProject} className="space-y-6">
                                <div>
                                    <label className="form-label">Project Title</label>
                                    <input type="text" className="form-input" placeholder="e.g. Build an E-commerce Website" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} required />
                                </div>

                                <div>
                                    <label className="form-label">Description</label>
                                    <textarea className="form-input min-h-[150px] resize-y" placeholder="Detail the features you need..." value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} required></textarea>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="form-label">Budget ($)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-3 text-text-muted">$</span>
                                            <input type="number" className="form-input pl-8" placeholder="5000" value={newProject.budget} onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="form-label">Required Skills</label>
                                        <input type="text" className="form-input" placeholder="React, Node.js, UI/UX" value={newProject.requiredSkills} onChange={(e) => setNewProject({ ...newProject, requiredSkills: e.target.value })} required />
                                        <p className="text-xs text-text-muted mt-1">Comma separated e.g., Next.js, Figma</p>
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary w-full py-4 text-lg">
                                    Publish Project
                                </button>
                            </form>
                        </div>
                    </div>
                ) : activeTab === 'active' ? (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Activity className="text-primary" /> Active Work Overview
                        </h2>
                        {loadingActive ? (
                            <div className="p-8 text-center text-text-muted">Loading active projects...</div>
                        ) : activeProjects.length === 0 ? (
                            <div className="glass-card text-center py-16">
                                <Activity className="mx-auto w-16 h-16 text-text-muted mb-4" />
                                <h3 className="text-xl font-bold mb-2">No active projects</h3>
                                <p className="text-text-muted mb-6">When you accept a proposal, the project will appear here.</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {activeProjects.map((proj) => (
                                    <div key={proj._id} className="glass-card p-6 flex flex-col gap-4 border border-primary/20">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold mb-1">{proj.title}</h3>
                                                <p className="text-sm text-text-muted">
                                                    Assigned to: <span className="text-white font-medium">{proj.assignedFreelancer?.name || 'Unknown'}</span> ({proj.assignedFreelancer?.email})
                                                </p>
                                            </div>
                                            <span className={`px-4 py-1 rounded-full text-xs font-bold border uppercase tracking-wide
                                                ${proj.status === 'completed' ? 'bg-success/10 text-success border-success/30' : 'bg-primary/10 text-primary border-primary/30'}
                                            `}>
                                                {proj.status.replace('_', ' ')}
                                            </span>
                                        </div>

                                        <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                                            <div className="flex-1">
                                                <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Final Budget</p>
                                                <p className="text-lg font-bold text-success">${proj.finalBudget || proj.budget}</p>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Started At</p>
                                                <p className="text-sm font-medium">{new Date(proj.updatedAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        {/* Project Updates Section */}
                                        <div className="bg-bg-canvas/50 rounded-xl p-4 border border-white/5">
                                            <h4 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Project Updates</h4>

                                            {proj.updates && proj.updates.length > 0 ? (
                                                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                                    {proj.updates.map((update, i) => (
                                                        <div key={i} className={`p-3 rounded-xl border ${update.postedBy === 'client' ? 'bg-primary/5 border-primary/20 ml-8' : 'bg-secondary/5 border-secondary/20 mr-8'}`}>
                                                            <div className="flex justify-between items-center mb-1">
                                                                <span className={`text-xs font-bold ${update.postedBy === 'client' ? 'text-primary' : 'text-secondary'}`}>
                                                                    {update.postedBy === 'client' ? 'You' : 'Freelancer'}
                                                                </span>
                                                                <span className="text-[10px] text-text-muted">{new Date(update.date).toLocaleDateString()}</span>
                                                            </div>
                                                            {update.text && <p className="text-sm text-white/90 mb-2">{update.text}</p>}
                                                            {update.image && (
                                                                <div className="mt-2 rounded-lg overflow-hidden border border-white/10 max-w-sm">
                                                                    <img src={`http://localhost:5000${update.image}`} alt="update attachment" className="w-full h-auto object-contain bg-black/50" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="text-sm text-text-muted italic mb-4">No project updates yet.</p>
                                            )}

                                            {proj.status === 'in_progress' && (
                                                <div className="flex flex-col gap-2">
                                                    {updateImage[proj._id] && (
                                                        <div className="flex items-center gap-2 p-2 bg-white/5 rounded-lg border border-white/10 w-max">
                                                            <span className="text-xs text-secondary truncate max-w-[150px]">{updateImage[proj._id].name}</span>
                                                            <button className="text-error hover:bg-error/20 p-1 rounded transition-colors" onClick={() => setUpdateImage({ ...updateImage, [proj._id]: null })}>
                                                                <Trash2 size={12} />
                                                            </button>
                                                        </div>
                                                    )}
                                                    <div className="flex gap-2 items-center">
                                                        <div className="relative isolate shrink-0">
                                                            <input
                                                                type="file"
                                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                                accept="image/*"
                                                                onChange={(e) => {
                                                                    if (e.target.files && e.target.files[0]) {
                                                                        setUpdateImage({ ...updateImage, [proj._id]: e.target.files[0] });
                                                                    }
                                                                }}
                                                            />
                                                            <div className="btn bg-white/10 hover:bg-white/20 border border-white/10 px-3 py-2 flex items-center justify-center">
                                                                <Plus size={18} className="text-text-muted" />
                                                            </div>
                                                        </div>
                                                        <input
                                                            type="text"
                                                            className="form-input flex-1 py-2"
                                                            placeholder="Post an update or instructions..."
                                                            value={updateText[proj._id] || ''}
                                                            onChange={(e) => setUpdateText({ ...updateText, [proj._id]: e.target.value })}
                                                            onKeyDown={(e) => { if (e.key === 'Enter') handleAddUpdate(proj._id); }}
                                                        />
                                                        <button
                                                            onClick={() => handleAddUpdate(proj._id)}
                                                            className="btn btn-primary px-4 py-2 text-sm whitespace-nowrap"
                                                            disabled={sendingUpdate}
                                                        >
                                                            {sendingUpdate ? 'Posting...' : 'Post Update'}
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {proj.status === 'in_progress' && (
                                            <button onClick={() => handleMarkComplete(proj._id)} className="btn bg-success/90 hover:bg-success text-white border border-success/50 mt-2 flex items-center justify-center gap-2">
                                                <CheckCircle size={18} /> Mark Project as Complete
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Folder className="text-secondary" /> Your Active Projects
                        </h2>

                        {loading ? (
                            <div className="p-8 text-center text-text-muted">Loading projects...</div>
                        ) : error ? (
                            <div className="p-4 bg-error/10 text-error rounded-xl border border-error/20">{error}</div>
                        ) : projects.length === 0 ? (
                            <div className="glass-card text-center py-16">
                                <div className="mx-auto w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                    <Layout className="text-text-muted" size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">No projects yet</h3>
                                <p className="text-text-muted mb-6">You haven't posted any projects. Create one to get started.</p>
                                <button onClick={() => setActiveTab('post')} className="btn btn-secondary px-6">
                                    Post a Project
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {projects.map((proj) => (
                                    <div key={proj._id} className="glass-card hover:border-white/20 transition-colors p-6 flex flex-col group">
                                        <div className="flex flex-col md:flex-row md:justify-between items-start gap-4 mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {proj.requiredSkills.map((s, idx) => (
                                                        <span key={idx} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                                                            {s}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <span className="shrink-0 px-4 py-2 bg-success/10 text-success border border-success/30 rounded-xl font-bold shadow-lg">
                                                ${proj.budget}
                                            </span>
                                        </div>

                                        <p className="text-text-muted text-sm mb-6 leading-relaxed line-clamp-3">
                                            {proj.description}
                                        </p>

                                        <div className="mt-auto pt-4 border-t border-border-subtle flex flex-col sm:flex-row gap-3">
                                            <button
                                                type="button"
                                                onClick={() => handleViewProposals(proj._id)}
                                                className="flex-1 btn btn-secondary flex items-center gap-2"
                                            >
                                                <Eye size={16} /> View Proposals{' '}
                                                <span className="bg-primary/20 text-text-main px-2 py-0.5 rounded-full text-xs">
                                                    {proposalCounts[proj._id] ?? 0}
                                                </span>
                                            </button>
                                            <button onClick={() => handleDelete(proj._id)} className="btn bg-error/10 hover:bg-error/20 text-error border border-error/30 hover:border-error/50 flex items-center justify-center gap-2">
                                                <Trash2 size={16} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {proposalModalProject && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
                    <div className="glass-card w-full max-w-3xl bg-bg-surface border border-white/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary"></div>
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-2xl font-bold mb-1 flex items-center gap-2">
                                    <Eye className="text-primary" /> Proposals for "{proposalModalProject.title}"
                                </h3>
                                <p className="text-text-muted text-sm">
                                    Budget: <span className="text-white font-semibold">${proposalModalProject.budget}</span>
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setProposalModalProject(null);
                                    setProposals([]);
                                    setProposalError('');
                                }}
                                className="text-text-muted hover:text-white text-sm px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                            >
                                Close
                            </button>
                        </div>

                        {loadingProposals ? (
                            <div className="py-10 text-center text-text-muted">Loading proposals...</div>
                        ) : proposalError ? (
                            <div className="p-4 bg-error/10 text-error rounded-xl border border-error/20 mb-4">
                                {proposalError}
                            </div>
                        ) : proposals.length === 0 ? (
                            <div className="py-10 text-center text-text-muted">
                                No proposals have been submitted for this project yet.
                            </div>
                        ) : (
                            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                                {proposals.map((prop) => {
                                    const status = prop.status || 'pending';
                                    const statusClasses =
                                        status === 'accepted'
                                            ? 'bg-success/10 text-success border-success/30'
                                            : status === 'rejected'
                                                ? 'bg-error/10 text-error border-error/30'
                                                : 'bg-amber-500/10 text-amber-400 border-amber-400/30';

                                    return (
                                        <div
                                            key={prop._id}
                                            className="border border-border-subtle rounded-xl p-4 bg-white/5 flex flex-col gap-3"
                                        >
                                            <div className="flex justify-between items-start gap-2">
                                                <div>
                                                    <p className="font-semibold text-white">
                                                        {prop.freelancerId?.name || 'Freelancer'}
                                                    </p>
                                                    <p className="text-xs text-text-muted">
                                                        {prop.freelancerId?.email || 'Email not available'}
                                                    </p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="shrink-0 px-3 py-1 rounded-full bg-success/10 text-success border border-success/30 text-sm font-bold">
                                                        ${prop.bidAmount}
                                                    </span>
                                                    <span
                                                        className={`px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wide ${statusClasses}`}
                                                    >
                                                        {status}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-text-muted whitespace-pre-line mb-2">
                                                {prop.proposalText}
                                            </p>

                                            {(prop.clientCounterAmount != null || prop.clientMessage) && (
                                                <div className="mt-1 mb-2 p-3 rounded-lg bg-primary/5 border border-primary/30 text-sm">
                                                    <p className="text-xs font-semibold text-primary mb-1">
                                                        Your previous response
                                                    </p>
                                                    {prop.clientCounterAmount != null && (
                                                        <p className="text-white mb-1">
                                                            Counter offer: <span className="font-semibold">${prop.clientCounterAmount}</span>
                                                        </p>
                                                    )}
                                                    {prop.clientMessage && (
                                                        <p className="text-xs text-text-muted whitespace-pre-line">
                                                            {prop.clientMessage}
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {status === 'pending' && (
                                                <div className="pt-3 mt-1 border-t border-border-subtle flex flex-col gap-3">
                                                    <div className="flex flex-col sm:flex-row gap-3">
                                                        <button
                                                            type="button"
                                                            disabled={updatingProposalId === prop._id}
                                                            onClick={() => handleUpdateProposalStatus(prop._id, 'accept')}
                                                            className="flex-1 btn bg-success/90 hover:bg-success text-white border border-success/50 disabled:opacity-60 disabled:cursor-not-allowed"
                                                        >
                                                            Accept Offer
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled={updatingProposalId === prop._id}
                                                            onClick={() => handleUpdateProposalStatus(prop._id, 'reject')}
                                                            className="flex-1 btn bg-transparent border border-error/40 text-error hover:bg-error/10 disabled:opacity-60 disabled:cursor-not-allowed"
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
                                                        <div className="flex-1 flex flex-col sm:flex-row gap-3 items-start">
                                                            <div>
                                                                <label className="block text-xs font-semibold text-text-muted mb-1">
                                                                    Counter amount ($)
                                                                </label>
                                                                <input
                                                                    type="number"
                                                                    className="form-input py-1.5 text-sm w-full sm:w-32"
                                                                    onChange={(e) => {
                                                                        const value = e.target.value ? Number(e.target.value) : null;
                                                                        setProposals((prev) =>
                                                                            prev.map((p) =>
                                                                                p._id === prop._id
                                                                                    ? { ...p, _localCounterAmount: value }
                                                                                    : p
                                                                            )
                                                                        );
                                                                    }}
                                                                    value={prop._localCounterAmount ?? ''}
                                                                />
                                                            </div>
                                                            <div className="flex-1">
                                                                <label className="block text-xs font-semibold text-text-muted mb-1">
                                                                    Message to freelancer
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input py-1.5 text-sm"
                                                                    placeholder="e.g. Can you deliver for a slightly lower budget?"
                                                                    onChange={(e) => {
                                                                        const value = e.target.value;
                                                                        setProposals((prev) =>
                                                                            prev.map((p) =>
                                                                                p._id === prop._id
                                                                                    ? { ...p, _localClientMessage: value }
                                                                                    : p
                                                                            )
                                                                        );
                                                                    }}
                                                                    value={prop._localClientMessage ?? ''}
                                                                />
                                                            </div>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            disabled={updatingProposalId === prop._id}
                                                            onClick={() =>
                                                                handleUpdateProposalStatus(prop._id, 'counter', {
                                                                    clientCounterAmount: prop._localCounterAmount,
                                                                    clientMessage: prop._localClientMessage
                                                                })
                                                            }
                                                            className="btn btn-secondary text-sm px-4 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                                        >
                                                            Send Counter Offer
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientDashboard;
