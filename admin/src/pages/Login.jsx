import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminAuthContext } from '../context/AdminAuthContext';
import { ShieldAlert, Mail, Lock, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const { loginAdmin } = useContext(AdminAuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const result = await loginAdmin(email, password);
        if (result.success) {
            navigate('/admin/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="card max-w-md w-full p-8 shadow-2xl relative overflow-hidden border-slate-800 bg-slate-950">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-400" />

                <div className="text-center mb-8">
                    <ShieldAlert className="mx-auto text-primary mb-4" size={48} />
                    <h1 className="text-2xl font-bold text-white tracking-tight">Admin Authentication</h1>
                    <p className="text-slate-400 text-sm mt-2">Restricted Access Portal</p>
                </div>

                {error && (
                    <div className="bg-error/10 text-error p-3 rounded-xl mb-6 text-center text-sm font-medium border border-error/20">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="form-label text-slate-300">Administrator Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="email"
                                className="form-input pl-10 bg-slate-900 border-slate-700 text-white focus:border-primary"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="form-label text-slate-300">Security Key</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                className="form-input pl-10 pr-10 bg-slate-900 border-slate-700 text-white focus:border-primary tracking-widest"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors p-1"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-3 text-base shadow-lg">
                        Authorize Access
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
