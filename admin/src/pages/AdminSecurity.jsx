import React, { useState } from 'react';
import { Lock, ShieldCheck, AlertCircle, Eye, EyeOff } from 'lucide-react';
import api from '../utils/api';

const AdminSecurity = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: '', message: '' });

        if (formData.newPassword !== formData.confirmPassword) {
            return setStatus({ type: 'error', message: 'New passwords do not match' });
        }

        if (formData.newPassword.length < 8) {
            return setStatus({ type: 'error', message: 'New password must be at least 8 characters long' });
        }

        setLoading(true);

        try {
            const response = await api.put('/admin/change-password', {
                currentPassword: formData.currentPassword,
                newPassword: formData.newPassword
            });

            setStatus({ type: 'success', message: response.data.message });
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.response?.data?.message || 'Error updating password'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                        <ShieldCheck className="text-primary" /> Security Settings
                    </h1>
                    <p className="text-slate-500 mt-2">Manage your administrator account security and credentials.</p>
                </div>
            </div>

            <div className="card max-w-xl bg-white border-slate-200">
                <h2 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4 flex items-center gap-2">
                    <Lock size={20} className="text-slate-500" /> Update Password
                </h2>

                {status.message && (
                    <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 text-sm font-medium ${status.type === 'error' ? 'bg-error/10 text-error border border-error/20' : 'bg-success/10 text-success border border-success/20'
                        }`}>
                        {status.type === 'error' ? <AlertCircle size={18} className="shrink-0 mt-0.5" /> : <ShieldCheck size={18} className="shrink-0 mt-0.5" />}
                        <p>{status.message}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block mb-1.5 text-slate-700 text-sm font-semibold">Current Password</label>
                        <div className="relative">
                            <input
                                type={showPasswords.current ? 'text' : 'password'}
                                name="currentPassword"
                                className="w-full px-3 py-2 pr-10 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 outline-none transition-colors duration-200 focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white"
                                value={formData.currentPassword}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPasswords(p => ({ ...p, current: !p.current }))}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                                aria-label={showPasswords.current ? 'Hide password' : 'Show password'}
                            >
                                {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block mb-1.5 text-slate-700 text-sm font-semibold">New Password</label>
                        <div className="relative">
                            <input
                                type={showPasswords.new ? 'text' : 'password'}
                                name="newPassword"
                                className="w-full px-3 py-2 pr-10 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 outline-none transition-colors duration-200 focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white"
                                value={formData.newPassword}
                                onChange={handleChange}
                                minLength="8"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPasswords(p => ({ ...p, new: !p.new }))}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                                aria-label={showPasswords.new ? 'Hide password' : 'Show password'}
                            >
                                {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">Must be at least 8 characters long.</p>
                    </div>

                    <div>
                        <label className="block mb-1.5 text-slate-700 text-sm font-semibold">Confirm New Password</label>
                        <div className="relative">
                            <input
                                type={showPasswords.confirm ? 'text' : 'password'}
                                name="confirmPassword"
                                className="w-full px-3 py-2 pr-10 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 outline-none transition-colors duration-200 focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength="8"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPasswords(p => ({ ...p, confirm: !p.confirm }))}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                                aria-label={showPasswords.confirm ? 'Hide password' : 'Show password'}
                            >
                                {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary w-full shadow-lg as flex items-center justify-center gap-2"
                        >
                            {loading ? 'Updating Credentials...' : 'Update Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminSecurity;
