import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, MapPin, Briefcase, Clock, Star, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await api.get('/projects');
                // Only show open projects to the public
                setProjects(data.filter(p => p.status === 'open'));
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch projects');
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    const filteredProjects = projects.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.requiredSkills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-bg-canvas">
            <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16 animate-in slide-in-from-bottom-6 duration-700">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">
                        Find the Perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Freelance Work</span>
                    </h1>
                    <p className="text-xl text-text-muted max-w-2xl mx-auto mb-8">
                        Browse thousands of open projects and land your next big client today. Build your career on Benifit.
                    </p>

                    <div className="max-w-3xl mx-auto relative group">
                        <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-colors rounded-3xl" />
                        <div className="relative flex items-center bg-bg-surface/80 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl">
                            <Search className="text-text-muted ml-4 mr-2" />
                            <input
                                type="text"
                                placeholder="Search by job title, skill, or keywords..."
                                className="flex-1 bg-transparent border-none text-white focus:ring-0 text-lg py-3 px-2"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="btn btn-primary px-8 py-3 text-lg rounded-xl hidden sm:block">Search Jobs</button>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <div className="hidden lg:block space-y-6">
                        <div className="glass-card p-6">
                            <h3 className="font-bold text-lg mb-4 text-white">Job Type</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-primary rounded focus:ring-primary focus:ring-offset-bg-canvas" defaultChecked />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Fixed Price</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-primary rounded focus:ring-primary focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Hourly Rate</span>
                                </label>
                            </div>
                        </div>

                        <div className="glass-card p-6">
                            <h3 className="font-bold text-lg mb-4 text-white">Experience Level</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-primary rounded focus:ring-primary focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Entry Level</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-primary rounded focus:ring-primary focus:ring-offset-bg-canvas" defaultChecked />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Intermediate</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-primary rounded focus:ring-primary focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Expert</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Job Listings */}
                    <div className="lg:col-span-3 space-y-6">
                        {loading ? (
                            <div className="text-center py-20">
                                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-text-muted text-lg">Loading open projects...</p>
                            </div>
                        ) : error ? (
                            <div className="glass-card p-8 text-center border-error/30 bg-error/5">
                                <p className="text-error text-lg">{error}</p>
                            </div>
                        ) : filteredProjects.length === 0 ? (
                            <div className="glass-card p-16 text-center">
                                <Briefcase className="w-16 h-16 text-text-muted mx-auto mb-4" />
                                <p className="text-2xl text-white font-bold mb-2">No projects found</p>
                                <p className="text-text-muted">Try adjusting your search criteria</p>
                            </div>
                        ) : (
                            filteredProjects.map((proj) => (
                                <div key={proj._id} className="glass-card p-6 hover:border-primary/40 transition-all duration-300 group flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors cursor-pointer" onClick={() => navigate('/login')}>
                                                {proj.title}
                                            </h3>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-4">
                                            <span className="flex items-center gap-1.5"><Clock size={16} /> Posted recently</span>
                                            <span className="flex items-center gap-1.5"><MapPin size={16} /> Remote</span>
                                            <span className="flex items-center gap-1.5"><Star size={16} className="text-amber-400" /> Client: {proj.clientId?.name || 'Verified Client'}</span>
                                        </div>

                                        <p className="text-text-muted text-sm leading-relaxed line-clamp-2 md:line-clamp-3 mb-6">
                                            {proj.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {proj.requiredSkills.map((s, i) => (
                                                <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-white/80 uppercase tracking-wider">
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="md:w-48 shrink-0 flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 text-right">
                                        <div>
                                            <p className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1">Budget</p>
                                            <p className="text-3xl font-black text-white">${proj.budget}</p>
                                        </div>

                                        <button onClick={() => navigate('/login')} className="btn btn-primary w-full shadow-lg mt-6 py-3 justify-center">
                                            Apply Now
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
