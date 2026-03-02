import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, User, ArrowRight, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const { registerClient } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const result = await registerClient(name, email, password);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative px-4 pt-20 pb-12">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-secondary/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="glass-card w-full max-w-md relative z-10 border border-border-subtle shadow-2xl backdrop-blur-xl p-8 sm:p-10">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold tracking-tight mb-2 flex justify-center items-center gap-2">
                        Create Client Account
                    </h2>
                    <p className="text-text-muted text-sm">Post projects and hire top-tier talent</p>
                </div>

                {error && (
                    <div className="bg-error/10 text-error p-3 rounded-xl mb-6 text-center text-sm font-medium border border-error/20 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top-2">
                        {error}
                    </div>
                )}

                <div className="mb-6 p-4 rounded-xl bg-success/5 border border-success/20 flex gap-3 text-sm text-success font-medium">
                    <ShieldCheck size={20} className="shrink-0" />
                    <span>All client accounts include enterprise-grade secure payments via escrow.</span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="form-label font-semibold text-text-muted mb-2 block">Full Name</label>
                        <div className="relative group">
                            <User className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="text"
                                className="form-input pl-12 py-3.5 bg-black/40 border-white/10 text-white rounded-xl focus:ring-primary/30 shadow-inner"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="form-label font-semibold text-text-muted mb-2 block">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="email"
                                className="form-input pl-12 py-3.5 bg-black/40 border-white/10 text-white rounded-xl focus:ring-primary/30 shadow-inner"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="form-label font-semibold text-text-muted mb-2 block">Password</label>
                        <div className="relative group">
                            <Lock className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-input pl-12 pr-12 py-3.5 bg-black/40 border-white/10 text-white rounded-xl focus:ring-primary/30 shadow-inner tracking-widest"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors p-1"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <p className="text-xs text-text-muted mt-2">Must be at least 8 characters</p>
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-4 text-base mt-2 shadow-lg hover:-translate-y-1 transition-transform flex items-center justify-center gap-2 group">
                        Register as Client <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                    </button>
                </form>

                <p className="text-center mt-8 text-text-muted text-sm border-t border-border-subtle pt-6 flex flex-col items-center gap-2">
                    <span>Are you a Freelancer instead?</span>
                    <Link to="/apply" className="px-4 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/30 hover:bg-secondary/20 transition-colors font-medium text-xs">
                        Submit a Freelancer Application
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
