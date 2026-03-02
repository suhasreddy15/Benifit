import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { Users as UsersIcon, Shield } from 'lucide-react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get('/admin/users');
            setUsers(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Error fetching users');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading Users...</div>;

    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                        <UsersIcon className="text-primary" /> User Directory
                    </h1>
                    <p className="text-slate-500 mt-2">Manage all registered clients, freelancers, and admins.</p>
                </div>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                    {error}
                </div>
            )}

            <div className="card bg-white shadow-sm border-slate-200 p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 font-bold">Name</th>
                                <th className="px-6 py-4 font-bold">Email</th>
                                <th className="px-6 py-4 font-bold">Role</th>
                                <th className="px-6 py-4 font-bold">Joined At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                                                {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
                                            </div>
                                            <p className="font-bold text-slate-900 text-base">{user?.name || 'Unknown'}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium">{user?.email || '—'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border flex w-fit items-center gap-1 ${user?.role === 'admin' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                                                user?.role === 'client' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                    'bg-teal-100 text-teal-700 border-teal-200'
                                            }`}>
                                            {user?.role === 'admin' && <Shield size={12} />}
                                            {user?.role || '—'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-400 font-medium">
                                        {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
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

export default Users;
