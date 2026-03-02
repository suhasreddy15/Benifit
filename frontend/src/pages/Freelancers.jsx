import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Search, MapPin, Briefcase, Star, Award, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const Freelancers = () => {
    const [freelancers, setFreelancers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFreelancers = async () => {
            try {
                const { data } = await api.get('/freelancer');
                setFreelancers(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch freelancers');
                setLoading(false);
            }
        };
        fetchFreelancers();
    }, []);

    const filteredFreelancers = freelancers.filter(f =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.skill.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-bg-canvas">
            <div className="pt-28 pb-16 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-in slide-in-from-bottom-6 duration-700">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">
                        Hire the World's Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-success to-primary">Talent</span>
                    </h1>
                    <p className="text-xl text-text-muted max-w-2xl mx-auto mb-8">
                        Connect with highly vetted, independent professionals perfectly suited to bring your vision to life.
                    </p>

                    <div className="max-w-3xl mx-auto relative group">
                        <div className="absolute inset-0 bg-success/20 blur-xl group-hover:bg-success/30 transition-colors rounded-3xl" />
                        <div className="relative flex items-center bg-bg-surface/80 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl">
                            <Search className="text-text-muted ml-4 mr-2" />
                            <input
                                type="text"
                                placeholder="Search talents by name, skill, or role..."
                                className="flex-1 bg-transparent border-none text-white focus:ring-0 text-lg py-3 px-2"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="btn bg-success hover:bg-success/80 text-white border-none py-3 px-8 text-lg rounded-xl shadow-lg hidden sm:block">Find Talent</button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div className="hidden lg:block space-y-6">
                        <div className="glass-card p-6">
                            <h3 className="font-bold text-lg mb-4 text-white">Skill Category</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" defaultChecked />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Web Development</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">UI/UX Design</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">Data Science</span>
                                </label>
                            </div>
                        </div>

                        <div className="glass-card p-6">
                            <h3 className="font-bold text-lg mb-4 text-white">Experience</h3>
                            <div className="space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">1 - 3 yrs</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" defaultChecked />
                                    <span className="text-text-muted group-hover:text-white transition-colors">3 - 5 yrs</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="form-checkbox bg-bg-canvas border-white/20 text-success rounded focus:ring-success focus:ring-offset-bg-canvas" />
                                    <span className="text-text-muted group-hover:text-white transition-colors">5+ yrs (Expert)</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-3 space-y-6">
                        {loading ? (
                            <div className="text-center py-20">
                                <div className="w-12 h-12 border-4 border-success border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-text-muted text-lg">Finding top-tier talent...</p>
                            </div>
                        ) : error ? (
                            <div className="glass-card p-8 text-center border-error/30 bg-error/5">
                                <p className="text-error text-lg">{error}</p>
                            </div>
                        ) : filteredFreelancers.length === 0 ? (
                            <div className="glass-card p-16 text-center">
                                <Award className="w-16 h-16 text-text-muted mx-auto mb-4" />
                                <p className="text-2xl text-white font-bold mb-2">No talent found</p>
                                <p className="text-text-muted">Try removing some search filters</p>
                            </div>
                        ) : (
                            filteredFreelancers.map((talent) => (
                                <div key={talent._id} className="glass-card p-6 border border-white/5 hover:border-success/40 transition-all duration-300 group">
                                    <div className="flex flex-col sm:flex-row items-start gap-6">
                                        <div className="w-full sm:w-20 h-20 rounded-2xl bg-gradient-to-tr from-white/10 to-white/5 flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative">
                                            <span className="text-2xl font-black text-white/50">{talent.name.substring(0, 2).toUpperCase()}</span>
                                            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"></div>
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-col md:flex-row md:justify-between items-start mb-2 gap-4">
                                                <div>
                                                    <h3 className="text-2xl font-bold text-white group-hover:text-success transition-colors cursor-pointer" onClick={() => navigate('/login')}>
                                                        {talent.name}
                                                    </h3>
                                                    <div className="flex items-center gap-4 mt-2 text-sm text-text-muted">
                                                        <span className="flex items-center gap-1">
                                                            <Briefcase size={16} className="text-success" />
                                                            {talent.experience} Experience
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Star size={16} className="text-amber-400" />
                                                            Top Rated Plus
                                                        </span>
                                                    </div>
                                                </div>
                                                <button onClick={() => navigate('/login')} className="btn bg-success/10 text-success hover:bg-success/20 border-success/30 px-6 shrink-0 group-hover:bg-success group-hover:text-white group-hover:border-success transition-all shadow-lg rounded-xl">
                                                    Invite to Job
                                                </button>
                                            </div>

                                            <p className="text-white/70 text-sm my-4 line-clamp-3 leading-relaxed">
                                                {talent.bio || "An active professional ready to work on interesting and challenging projects on Benifit."}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {talent.skill && talent.skill.map((skill, index) => (
                                                    <span key={index} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-white/80 tracking-wide">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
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

export default Freelancers;
