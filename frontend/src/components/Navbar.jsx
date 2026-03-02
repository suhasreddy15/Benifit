import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Wallet, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setMobileMenuOpen(false);
        navigate('/login');
    };

    const closeMenu = () => setMobileMenuOpen(false);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-bg-canvas/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" onClick={closeMenu} className="flex items-center gap-2 group">
                    <div className="p-2 rounded-xl bg-gradient-to-tr from-primary to-secondary group-hover:scale-105 transition-transform duration-300 shadow-lg">
                        <Wallet className="text-white" size={24} />
                    </div>
                    <span className="font-extrabold text-2xl tracking-tight text-white">Benifit</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className={`text-sm font-medium transition-colors hover:text-white ${location.pathname === '/' ? 'text-white' : 'text-text-muted'}`}>Home</Link>
                    {user?.role !== 'freelancer' && (
                        <>
                            <Link to="/projects" className={`text-sm font-medium transition-colors hover:text-white ${location.pathname === '/projects' ? 'text-white' : 'text-text-muted'}`}>Find Work</Link>
                            <Link to="/freelancers" className={`text-sm font-medium transition-colors hover:text-white ${location.pathname === '/freelancers' ? 'text-white' : 'text-text-muted'}`}>Find Talent</Link>
                        </>
                    )}

                    <div className="h-6 w-px bg-white/10 mx-2" />

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link to="/dashboard" className="btn bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm py-2 px-4 flex gap-2">
                                <LayoutDashboard size={16} /> Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn bg-primary hover:bg-primary-hover text-white text-sm py-2 px-4 shadow-lg flex gap-2">
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/apply" className="text-sm font-medium text-primary hover:text-primary-hover transition-colors">Become a Freelancer</Link>
                            <Link to="/login" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Login</Link>
                            <Link to="/register" className="btn btn-primary text-sm py-2.5 px-6 rounded-lg ml-2 shadow-lg">Sign Up</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-bg-surface border-b border-border-subtle p-6 flex flex-col gap-6 shadow-2xl">
                    <Link to="/" onClick={closeMenu} className="text-lg font-medium text-white hover:text-primary transition-colors">Home</Link>
                    {user?.role !== 'freelancer' && (
                        <>
                            <Link to="/projects" onClick={closeMenu} className="text-lg font-medium text-white hover:text-primary transition-colors">Find Work</Link>
                            <Link to="/freelancers" onClick={closeMenu} className="text-lg font-medium text-white hover:text-primary transition-colors">Find Talent</Link>
                        </>
                    )}

                    <div className="w-full h-px bg-white/10 my-2" />

                    {user ? (
                        <div className="flex flex-col gap-4">
                            <Link to="/dashboard" onClick={closeMenu} className="btn bg-white/5 border border-white/10 justify-center">
                                Dashboard
                            </Link>
                            <button onClick={handleLogout} className="btn btn-primary justify-center">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4">
                            <Link to="/apply" onClick={closeMenu} className="text-lg font-medium text-primary hover:text-primary-hover transition-colors">Become a Freelancer</Link>
                            <Link to="/login" onClick={closeMenu} className="text-lg font-medium text-white hover:text-primary transition-colors">Login</Link>
                            <Link to="/register" onClick={closeMenu} className="btn btn-primary justify-center">Sign Up</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
