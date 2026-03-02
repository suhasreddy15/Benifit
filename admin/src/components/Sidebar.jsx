import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AdminAuthContext } from '../context/AdminAuthContext';
import { LayoutDashboard, Users, FolderKanban, FileText, BarChart3, LogOut, ShieldCheck, Lock } from 'lucide-react';

const Sidebar = () => {
    const { admin, logoutAdmin } = useContext(AdminAuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutAdmin();
        navigate('/admin/login');
    };

    const navItems = [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { label: 'Users', icon: Users, path: '/admin/users' },
        { label: 'Projects', icon: FolderKanban, path: '/admin/projects' },
        { label: 'Applications', icon: FileText, path: '/admin/applications' },
        { label: 'Reports', icon: BarChart3, path: '/admin/reports' },
        { label: 'Security Settings', icon: Lock, path: '/admin/security' },
    ];

    return (
        <aside className="w-64 bg-slate-900 min-h-screen text-slate-300 flex flex-col shadow-xl flex-shrink-0">
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-2xl font-black text-white flex items-center gap-2 tracking-tight">
                    <ShieldCheck className="text-primary" />
                    Benifit HQ
                </h2>
                <p className="text-xs text-slate-500 mt-1 uppercase font-semibold tracking-wider">Admin Portal</p>
            </div>

            <div className="flex-1 py-6 px-4 space-y-2 flex flex-col">
                {navItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors duration-200 ${isActive
                                ? 'bg-primary/10 text-primary'
                                : 'hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        {item.label}
                    </NavLink>
                ))}

                <button
                    onClick={handleLogout}
                    className="mt-auto flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-colors duration-200"
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </div>

            {admin && (
                <div className="p-4 border-t border-slate-800 bg-slate-950/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-white shadow-md">
                        {admin?.name ? admin.name.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-semibold text-white truncate">{admin?.name || 'Admin'}</p>
                        <p className="text-xs text-slate-500 truncate">{admin?.email || ''}</p>
                    </div>
                </div>
            )}
        </aside>
    );
};

export default Sidebar;
