import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { User, Mail, PenTool, Award, Link as LinkIcon, FileText, UploadCloud, CheckCircle, AlertCircle, Paperclip } from 'lucide-react';

const ApplyFreelancer = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        skill: '',
        experience: '',
        portfolio: '',
        bio: ''
    });
    const [resumeFile, setResumeFile] = useState(null);

    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setResumeFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });
        setLoading(true);

        try {
            if (!resumeFile) {
                setStatus({ type: 'error', message: 'Please upload your resume.' });
                setLoading(false);
                return;
            }

            const sendData = new FormData();
            sendData.append('name', formData.name);
            sendData.append('email', formData.email);
            sendData.append('skill', formData.skill);
            sendData.append('experience', formData.experience);
            sendData.append('portfolio', formData.portfolio);
            sendData.append('bio', formData.bio);
            sendData.append('resume', resumeFile);

            await api.post('/freelancer/apply', sendData, {
                headers: { 'Content-Type': undefined }
            });
            setStatus({
                type: 'success',
                message: 'Application Submitted! Our team will review your profile usually within 48 hours.'
            });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.message || 'Failed to submit application. Please try again.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-28 pb-16 px-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-bg-canvas to-bg-canvas">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 flex items-center justify-center gap-3">
                        <UploadCloud className="text-primary hidden sm:block" size={40} />
                        Join the <span className="text-gradient">Elite Network</span>
                    </h1>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Benifit works with the top 1% of independent professionals. Submit your application below to start landing high-paying clients.
                    </p>
                </div>

                <div className="glass-card shadow-2xl border-white/10 p-8 sm:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none" />

                    {status.message && (
                        <div className={`mb-8 p-6 rounded-xl border flex items-start gap-4 animate-in fade-in slide-in-from-top-4 ${status.type === 'error'
                            ? 'bg-error/10 border-error/20 text-error'
                            : 'bg-success/10 border-success/30 text-success'
                            }`}>
                            {status.type === 'error' ? <AlertCircle className="shrink-0 mt-0.5" /> : <CheckCircle className="shrink-0 mt-0.5" />}
                            <div>
                                <h4 className="font-bold text-lg mb-1">{status.type === 'success' ? 'Success!' : 'Oops!'}</h4>
                                <p className="text-sm">{status.message}</p>
                            </div>
                        </div>
                    )}

                    {status.type !== 'success' ? (
                        <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="form-label font-semibold text-text-muted mb-2">Legal Name</label>
                                    <div className="relative group">
                                        <User className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                        <input type="text" name="name" className="form-input pl-12 bg-black/40 border-white/5 focus:bg-black/60" placeholder="Jane Doe" value={formData.name} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label font-semibold text-text-muted mb-2">Professional Email</label>
                                    <div className="relative group">
                                        <Mail className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                        <input type="email" name="email" className="form-input pl-12 bg-black/40 border-white/5 focus:bg-black/60" placeholder="jane@studio.com" value={formData.email} onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="form-label font-semibold text-text-muted mb-2">Core Skills (Comma Separated)</label>
                                <div className="relative group">
                                    <PenTool className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                    <input type="text" name="skill" className="form-input pl-12 bg-black/40 border-white/5 focus:bg-black/60" placeholder="React, Node.js, UI/UX, Python" value={formData.skill} onChange={handleChange} required />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="form-label font-semibold text-text-muted mb-2">Years of Experience</label>
                                    <div className="relative group">
                                        <Award className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors z-10" size={20} />
                                        <select name="experience" className="form-input pl-12 bg-black/40 border-white/5 focus:bg-black/60 appearance-none text-white/80" value={formData.experience} onChange={handleChange} required>
                                            <option value="" disabled>Select experience tier</option>
                                            <option value="1-3 years">Junior (1-3 years)</option>
                                            <option value="3-5 years">Mid-Level (3-5 years)</option>
                                            <option value="5-10 years">Senior (5-10 years)</option>
                                            <option value="10+ years">Staff/Principal (10+ years)</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label font-semibold text-text-muted mb-2">Portfolio / GitHub URL</label>
                                    <div className="relative group">
                                        <LinkIcon className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                                        <input type="url" name="portfolio" className="form-input pl-12 bg-black/40 border-white/5 focus:bg-black/60" placeholder="https://github.com/janedoe" value={formData.portfolio} onChange={handleChange} required />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="form-label font-semibold text-text-muted mb-2 flex items-center gap-2">
                                    <Paperclip size={18} /> Upload Resume (PDF, DOC)
                                </label>
                                <div className="relative group">
                                    <input
                                        type="file"
                                        name="resume"
                                        accept=".pdf,.doc,.docx"
                                        className="form-input bg-black/40 border-white/5 focus:bg-black/60 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30"
                                        onChange={handleFileChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="form-label font-semibold text-text-muted mb-2 flex items-center gap-2">
                                    <FileText size={18} /> Professional Summary
                                </label>
                                <textarea
                                    name="bio"
                                    className="form-input min-h-[150px] resize-y bg-black/40 border-white/5 focus:bg-black/60 p-5"
                                    placeholder="Detail your career highlights, favorite tech stacks, and what makes you stand out..."
                                    value={formData.bio}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button disabled={loading} type="submit" className="btn btn-primary w-full py-4 text-lg font-bold shadow-lg hover:shadow-lg flex justify-center items-center gap-2">
                                {loading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Submit for Review'}
                            </button>
                        </form>
                    ) : (
                        <div className="text-center py-10">
                            <div className="inline-flex justify-center flex-col items-center">
                                <Link to="/" className="btn btn-primary px-8">Return Home</Link>
                            </div>
                        </div>
                    )}
                </div>

                <p className="text-center mt-8 text-text-muted text-sm">
                    Already approved? <Link to="/login" className="text-secondary hover:text-white font-semibold transition-colors">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default ApplyFreelancer;
