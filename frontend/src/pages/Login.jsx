import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(email, password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative px-4 pt-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="glass-card w-full max-w-md relative z-10 border border-border-subtle shadow-2xl backdrop-blur-xl p-8 sm:p-10">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-extrabold tracking-tight mb-2">Welcome Back</h2>
                    <p className="text-text-muted text-sm">Sign in to your Benifit account to continue</p>
                </div>

                {error && (
                    <div className="bg-error/10 text-error p-4 rounded-xl mb-8 text-center text-sm font-medium border border-error/20 flex items-center justify-center gap-2 animate-in fade-in slide-in-from-top-2">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="form-label font-semibold text-text-muted mb-2 block">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="email"
                                className="form-input pl-12 py-4 bg-black/40 border-white/10 text-white rounded-xl focus:ring-primary/30 shadow-inner"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="form-label font-semibold text-text-muted block m-0">Password</label>
                            <a href="#" className="text-xs text-primary hover:text-primary-hover font-medium">Forgot Password?</a>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute top-1/2 -translate-y-1/2 left-4 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-input pl-12 pr-12 py-4 bg-black/40 border-white/10 text-white rounded-xl focus:ring-primary/30 shadow-inner tracking-widest"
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
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-4 text-lg mt-4 shadow-lg hover:shadow-lg flex items-center justify-center gap-2 group">
                        Login Securely <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                </form>

                <p className="text-center mt-10 text-text-muted text-sm border-t border-border-subtle pt-6">
                    Don't have an account? <Link to="/register" className="text-primary hover:text-white font-semibold transition-colors ml-1">Sign up here</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
