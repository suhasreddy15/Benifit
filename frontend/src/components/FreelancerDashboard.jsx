import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, Send, FileCode, CheckCircle, Activity, User, Folder, DollarSign, TrendingUp, Plus, Trash2 } from 'lucide-react';

const FreelancerDashboard = () => {
    const [activeTab, setActiveTab] = useState('applied'); // applied, active, earnings, profile
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [biddingProject, setBiddingProject] = useState(null);
    const [bidAmount, setBidAmount] = useState('');
    const [proposalText, setProposalText] = useState('');

    const [myProposals, setMyProposals] = useState([]);
    const [loadingMyProposals, setLoadingMyProposals] = useState(false);
    const [myProposalsError, setMyProposalsError] = useState('');

    const [activeProjects, setActiveProjects] = useState([]);
    const [loadingActive, setLoadingActive] = useState(false);
    const [updateText, setUpdateText] = useState({});
    const [updateImage, setUpdateImage] = useState({});
    const [sendingUpdate, setSendingUpdate] = useState(false);
    const [earnings, setEarnings] = useState({ total: 0, pending: 0, completedProjects: 0 });

    const [profile, setProfile] = useState({ name: '', skill: '', experience: '', portfolio: '', bio: '', photo: '' });
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });
    const [uploadingPhoto, setUploadingPhoto] = useState(false);

    useEffect(() => {
        if (activeTab === 'applied') {
            fetchMyProposals();
        } else if (activeTab === 'active') {
            fetchActiveProjects();
        } else if (activeTab === 'earnings') {
            calculateEarnings();
        } else if (activeTab === 'profile') {
            fetchProfile();
        }
    }, [activeTab]);

    const calculateEarnings = async () => {
        try {
            const { data } = await api.get('/projects/my-active');
            let total = 0;
            let pending = 0;
            let compCount = 0;

            data.forEach(proj => {
                if (proj.status === 'completed') {
                    total += (proj.finalBudget || proj.budget);
                    compCount++;
                } else if (proj.status === 'in_progress') {
                    pending += (proj.finalBudget || proj.budget);
                }
            });
            setEarnings({ total, pending, completedProjects: compCount });
        } catch (err) {
            console.error("Error calculating earnings", err);
        }
    };

    const fetchProfile = async () => {
        setLoadingProfile(true);
        try {
            const { data } = await api.get('/freelancer/me');
            setProfile({
                name: data.name || '',
                skill: data.skill ? data.skill.join(', ') : '',
                experience: data.experience || '',
                portfolio: data.portfolio || '',
                bio: data.bio || '',
                photo: data.photo || ''
            });
        } catch (err) {
            console.error("Error fetching profile", err);
        } finally {
            setLoadingProfile(false);
        }
    };

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setProfileMessage({ type: '', text: '' });
        try {
            const { data } = await api.put('/freelancer/me', profile);
            setProfileMessage({ type: 'success', text: 'Profile updated successfully!' });
            setProfile({
                name: data.name || '',
                skill: data.skill ? data.skill.join(', ') : '',
                experience: data.experience || '',
                portfolio: data.portfolio || '',
                bio: data.bio || '',
                photo: data.photo || ''
            });
        } catch (err) {
            setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Error updating profile' });
        }
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('photo', file);

        setUploadingPhoto(true);
        setProfileMessage({ type: '', text: '' });
        try {
            const { data } = await api.post('/freelancer/me/photo', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setProfile(prev => ({ ...prev, photo: data.photo }));
            setProfileMessage({ type: 'success', text: 'Photo uploaded successfully!' });
        } catch (err) {
            setProfileMessage({ type: 'error', text: err.response?.data?.message || 'Error uploading photo' });
        } finally {
            setUploadingPhoto(false);
        }
    };

    const fetchMyProposals = async () => {
        setLoadingMyProposals(true);
        setMyProposalsError('');
        try {
            const { data } = await api.get('/proposals/mine');
            setMyProposals(data);
        } catch (err) {
            setMyProposalsError(err.response?.data?.message || 'Error fetching your proposals');
        } finally {
            setLoadingMyProposals(false);
        }
    };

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

    const handleSubmitProposal = async (e) => {
        e.preventDefault();
        try {
            await api.post('/proposals', {
                projectId: biddingProject._id,
                bidAmount: Number(bidAmount),
                proposalText
            });
            alert('Proposal submitted successfully!');
            setBiddingProject(null);
            setBidAmount('');
            setProposalText('');
        } catch (err) {
            alert(err.response?.data?.message || 'Error submitting proposal');
        }
    };

    const handleRespondToCounter = async (proposalId, action) => {
        try {
            await api.patch(`/proposals/${proposalId}/freelancer/${action}`);
            fetchMyProposals();
        } catch (err) {
            alert(err.response?.data?.message || 'Error updating proposal');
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
        <div className="flex flex-col md:flex-row gap-8 min-h-[70vh] relative">
            {/* Sidebar */}
            <div className="w-full md:w-64 shrink-0">
                <div className="glass-card p-4 sticky top-28 flex flex-col gap-2">
                    <button
                        onClick={() => setActiveTab('applied')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'applied' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <CheckCircle size={20} /> My Proposals
                    </button>
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'active' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <Folder size={20} /> Active Work
                    </button>
                    <button
                        onClick={() => setActiveTab('earnings')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'earnings' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <DollarSign size={20} /> Earnings
                    </button>

                    <div className="h-px bg-border-subtle my-2" />

                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'profile' ? 'bg-primary text-white shadow-lg' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                    >
                        <User size={20} /> Manage Profile
                    </button>
                </div>
            </div>

            {biddingProject && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-4">
                    <div className="glass-card w-full max-w-2xl bg-bg-surface border border-white/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary"></div>
                        <h3 className="text-2xl font-bold mb-2">Submit Proposal</h3>
                        <p className="text-text-muted mb-8">You are bidding on: <span className="text-white font-medium">"{biddingProject.title}"</span></p>

                        <form onSubmit={handleSubmitProposal}>
                            <div className="mb-6">
                                <label className="form-label">Bid Amount ($)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-3 text-text-muted font-bold">$</span>
                                    <input type="number" className="form-input pl-10" placeholder="Proposed budget..." value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} required />
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="form-label">Cover Letter / Proposal Details</label>
                                <textarea className="form-input min-h-[160px] resize-y" placeholder="Hi, I am an expert in this because..." value={proposalText} onChange={(e) => setProposalText(e.target.value)} required></textarea>
                            </div>

                            <div className="flex gap-4">
                                <button type="button" onClick={() => setBiddingProject(null)} className="flex-1 btn btn-secondary py-3 text-lg">
                                    Cancel
                                </button>
                                <button type="submit" className="flex-1 btn btn-primary flex justify-center items-center gap-2 py-3 text-lg">
                                    <Send size={20} /> Submit Bid
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Main Panel */}
            <div className="flex-1 w-full bg-white/5 border border-border-subtle rounded-2xl p-6 backdrop-blur-sm relative">
                {activeTab === 'earnings' && (
                    <div className="animate-in fade-in duration-500 py-4">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <TrendingUp className="text-primary" /> Earnings Overview
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="glass-card p-6 border border-success/30 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-success/5 group-hover:bg-success/10 transition-colors"></div>
                                <div className="relative">
                                    <p className="text-sm font-bold text-success uppercase tracking-wider mb-2">Total Earnings</p>
                                    <h3 className="text-4xl font-black text-white">${earnings.total.toLocaleString()}</h3>
                                    <p className="text-sm text-text-muted mt-2">from finalized contracts</p>
                                </div>
                            </div>

                            <div className="glass-card p-6 border border-amber-400/30 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-amber-400/5 group-hover:bg-amber-400/10 transition-colors"></div>
                                <div className="relative">
                                    <p className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">Pending Escrow</p>
                                    <h3 className="text-4xl font-black text-white">${earnings.pending.toLocaleString()}</h3>
                                    <p className="text-sm text-text-muted mt-2">from ongoing active work</p>
                                </div>
                            </div>

                            <div className="glass-card p-6 border border-primary/30 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                                <div className="relative">
                                    <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2">Projects Delivered</p>
                                    <h3 className="text-4xl font-black text-white">{earnings.completedProjects}</h3>
                                    <p className="text-sm text-text-muted mt-2">successful milestones hit</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card p-8 text-center border border-white/10">
                            <DollarSign className="w-16 h-16 text-text-muted mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Withdrawal System</h3>
                            <p className="text-text-muted">You can request withdrawals once your available balance exceeds $100. (Feature coming soon)</p>
                        </div>
                    </div>
                )}

                {activeTab === 'applied' && (
                    <div className="animate-in fade-in duration-500 py-4">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Activity className="text-primary" /> Your Proposals
                        </h2>
                        {loadingMyProposals ? (
                            <p className="text-text-muted text-center py-8">Loading your proposals...</p>
                        ) : myProposalsError ? (
                            <p className="text-error text-center py-8">{myProposalsError}</p>
                        ) : myProposals.length === 0 ? (
                            <div className="glass-card text-center py-16">
                                <Activity className="mx-auto mb-4 text-text-muted" size={48} />
                                <p className="text-lg text-white mb-1">No proposals yet</p>
                                <p className="text-text-muted text-sm">
                                    Browse projects in the global Find Work page and submit your first proposal.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {myProposals.map((p) => {
                                    const status = p.status || 'pending';
                                    const statusClasses =
                                        status === 'accepted'
                                            ? 'bg-success/10 text-success border-success/30'
                                            : status === 'rejected'
                                                ? 'bg-error/10 text-error border-error/30'
                                                : 'bg-amber-500/10 text-amber-400 border-amber-400/30';

                                    return (
                                        <div key={p._id} className="glass-card p-4 flex flex-col gap-3">
                                            <div className="flex justify-between items-start gap-3">
                                                <div>
                                                    <p className="text-sm text-text-muted">Project</p>
                                                    <p className="text-lg font-semibold text-white">
                                                        {p.projectId?.title || 'Project'}
                                                    </p>
                                                    <p className="text-xs text-text-muted mt-1">
                                                        Client budget:{' '}
                                                        <span className="text-white font-medium">
                                                            $
                                                            {p.projectId?.budget != null
                                                                ? p.projectId.budget
                                                                : 'N/A'}
                                                        </span>
                                                    </p>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/30 text-xs font-semibold">
                                                        Your bid: ${p.bidAmount}
                                                    </span>
                                                    <span
                                                        className={`px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wide ${statusClasses}`}
                                                    >
                                                        {status}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="pt-2 border-t border-border-subtle text-left">
                                                <p className="text-xs font-semibold text-text-muted mb-1">Your message</p>
                                                <p className="text-sm text-text-muted whitespace-pre-line">
                                                    {p.proposalText}
                                                </p>
                                            </div>

                                            {(p.clientCounterAmount != null || p.clientMessage) && (
                                                <div className="mt-3 pt-3 border-t border-primary/30 bg-primary/5 rounded-lg px-3 pb-2">
                                                    <p className="text-xs font-semibold text-primary mb-1">
                                                        Client response
                                                    </p>
                                                    {p.clientCounterAmount != null && (
                                                        <p className="text-sm text-white mb-1">
                                                            Counter offer:{' '}
                                                            <span className="font-semibold">
                                                                ${p.clientCounterAmount}
                                                            </span>
                                                        </p>
                                                    )}
                                                    {p.clientMessage && (
                                                        <p className="text-xs text-text-muted whitespace-pre-line">
                                                            {p.clientMessage}
                                                        </p>
                                                    )}
                                                    {status === 'pending' && p.clientCounterAmount != null && (
                                                        <div className="flex gap-3 mt-3 pt-2 border-t border-primary/20">
                                                            <button
                                                                onClick={() => handleRespondToCounter(p._id, 'accept')}
                                                                className="btn bg-success/90 hover:bg-success text-white border border-success/50 text-xs py-1.5 flex-1"
                                                            >
                                                                Accept Counter Offer
                                                            </button>
                                                            <button
                                                                onClick={() => handleRespondToCounter(p._id, 'reject')}
                                                                className="btn bg-transparent border border-error/40 text-error hover:bg-error/10 text-xs py-1.5 flex-1"
                                                            >
                                                                Reject Offer
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'active' && (
                    <div className="animate-in fade-in duration-500 py-4">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Folder className="text-primary" /> Active Contracts
                        </h2>
                        {loadingActive ? (
                            <p className="text-text-muted text-center py-8">Loading your contracts...</p>
                        ) : activeProjects.length === 0 ? (
                            <div className="glass-card text-center py-16">
                                <Folder className="mx-auto mb-4 text-text-muted" size={48} />
                                <p className="text-lg text-white mb-1">No active contracts</p>
                                <p className="text-text-muted text-sm">
                                    When a client accepts your proposal or you accept a counter-offer, the project will appear here.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {activeProjects.map((proj) => (
                                    <div key={proj._id} className="glass-card p-6 flex flex-col gap-4 border border-primary/20">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-xl font-bold mb-1">{proj.title}</h3>
                                                <p className="text-sm text-text-muted">
                                                    Client: <span className="text-white font-medium">{proj.clientId?.name || 'Unknown'}</span>
                                                </p>
                                            </div>
                                            <span className={`px-4 py-1 rounded-full text-xs font-bold border uppercase tracking-wide
                                                ${proj.status === 'completed' ? 'bg-success/10 text-success border-success/30' : 'bg-primary/10 text-primary border-primary/30'}
                                            `}>
                                                {proj.status.replace('_', ' ')}
                                            </span>
                                        </div>

                                        <p className="text-sm text-text-muted mt-2">{proj.description}</p>

                                        <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 mt-2">
                                            <div className="flex-1">
                                                <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Final Budget</p>
                                                <p className="text-lg font-bold text-success">${proj.finalBudget || proj.budget}</p>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Agreed On</p>
                                                <p className="text-sm font-medium">{new Date(proj.updatedAt).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        {/* Project Updates Section */}
                                        <div className="bg-bg-canvas/50 rounded-xl p-4 border border-white/5 mt-4">
                                            <h4 className="font-bold text-sm text-text-muted uppercase tracking-wider mb-3">Project Updates</h4>

                                            {proj.updates && proj.updates.length > 0 ? (
                                                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                                    {proj.updates.map((update, i) => (
                                                        <div key={i} className={`p-3 rounded-xl border ${update.postedBy === 'freelancer' ? 'bg-primary/5 border-primary/20 ml-8' : 'bg-secondary/5 border-secondary/20 mr-8'}`}>
                                                            <div className="flex justify-between items-center mb-1">
                                                                <span className={`text-xs font-bold ${update.postedBy === 'freelancer' ? 'text-primary' : 'text-secondary'}`}>
                                                                    {update.postedBy === 'freelancer' ? 'You' : 'Client'}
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
                                                            placeholder="Post an update for the client..."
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

                                        {proj.status === 'completed' && (
                                            <div className="bg-success/5 border border-success/20 p-3 rounded-lg text-center mt-2">
                                                <p className="text-success text-sm font-semibold flex items-center justify-center gap-2">
                                                    <CheckCircle size={16} /> Job has been marked as complete by the client!
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="animate-in fade-in duration-500 py-4 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <User className="text-primary" /> Manage Profile
                        </h2>

                        {profileMessage.text && (
                            <div className={`p-4 rounded-xl mb-6 border ${profileMessage.type === 'success' ? 'bg-success/10 border-success/30 text-success' : 'bg-error/10 border-error/30 text-error'}`}>
                                {profileMessage.text}
                            </div>
                        )}

                        {loadingProfile ? (
                            <div className="text-center py-8 text-text-muted">Loading profile...</div>
                        ) : (
                            <div className="glass-card p-6 space-y-6">
                                <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-white/10">
                                    <div className="relative">
                                        <div className="w-24 h-24 rounded-full overflow-hidden bg-primary/20 border-2 border-primary/50 flex items-center justify-center shrink-0">
                                            {profile.photo ? (
                                                <img src={`http://localhost:5000${profile.photo}`} alt="Profile" className="w-full h-full object-cover" />
                                            ) : (
                                                <User size={40} className="text-primary/70" />
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="text-lg font-bold mb-2">Passport Photo</h3>
                                        <p className="text-xs text-text-muted mb-4 max-w-sm">
                                            Upload a professional, passport-sized photo. It helps clients verify your identity and builds trust. JPG or PNG.
                                        </p>
                                        <div className="relative inline-block">
                                            <input
                                                type="file"
                                                accept="image/jpeg, image/png, image/jpg"
                                                onChange={handlePhotoUpload}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                disabled={uploadingPhoto}
                                            />
                                            <button type="button" className={`btn ${uploadingPhoto ? 'btn-secondary opacity-70' : 'btn-primary'} px-4 py-2 text-sm`}>
                                                {uploadingPhoto ? 'Uploading...' : 'Upload Photo'}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <form onSubmit={handleProfileUpdate} className="space-y-6">
                                    <div>
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={profile.name}
                                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">Skills</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="React, Node.js, Design..."
                                            value={profile.skill}
                                            onChange={(e) => setProfile({ ...profile, skill: e.target.value })}
                                            required
                                        />
                                        <p className="text-xs text-text-muted mt-1">Comma separated</p>
                                    </div>

                                    <div>
                                        <label className="form-label">Experience Level</label>
                                        <select
                                            className="form-input"
                                            value={profile.experience}
                                            onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                                            required
                                        >
                                            <option value="Beginner">Beginner (0-2 years)</option>
                                            <option value="Intermediate">Intermediate (2-5 years)</option>
                                            <option value="Expert">Expert (5+ years)</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="form-label">Portfolio URL</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="https://yourportfolio.com"
                                            value={profile.portfolio}
                                            onChange={(e) => setProfile({ ...profile, portfolio: e.target.value })}
                                        />
                                    </div>

                                    <div>
                                        <label className="form-label">Bio / Cover Letter</label>
                                        <textarea
                                            className="form-input min-h-[120px]"
                                            placeholder="Tell clients about your expertise..."
                                            value={profile.bio}
                                            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                                            required
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="btn btn-primary w-full py-3">
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FreelancerDashboard;
