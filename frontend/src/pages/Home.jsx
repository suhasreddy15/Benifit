import React from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight, Search, Code, PenTool, Database, Smartphone,
    Cpu, Star, CheckCircle, Shield, MessageSquare, Target, Activity
} from 'lucide-react';

const Home = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center px-4">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="z-10 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
                        Hire the World's Best <br />
                        <span className="text-gradient">Freelance Talent</span>
                    </h1>
                    <p className="text-xl text-text-muted max-w-2xl mx-auto mb-10">
                        Benifit connects visionary clients with elite developers, designers, and tech experts across the globe. Seamlessly build your next big thing.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center backdrop-blur-md bg-white/5 p-2 rounded-2xl border border-white/10 w-full max-w-2xl mx-auto mb-12 shadow-2xl">
                        <Search className="text-text-muted ml-4" size={24} />
                        <input
                            type="text"
                            placeholder="Search for skills, experts, or projects..."
                            className="bg-transparent border-none outline-none text-white w-full py-3 px-2 text-lg"
                        />
                        <button className="btn btn-primary whitespace-nowrap px-8 py-3 rounded-xl m-1">
                            Search
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link to="/register" className="btn btn-primary text-lg px-8 py-4">
                            Hire Talent <ArrowRight className="ml-2" size={20} />
                        </Link>
                        <Link to="/apply" className="btn btn-secondary text-lg px-8 py-4 bg-transparent">
                            Apply as Freelancer
                        </Link>
                    </div>
                </div>
            </section>

            {/* Trusted Companies */}
            <section className="py-12 border-y border-border-subtle bg-black/20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-text-muted text-sm font-semibold tracking-wider uppercase mb-8">Trusted by forward-thinking teams</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Generic Company Text Logos since we don't have SVGs */}
                        <span className="text-2xl font-bold font-serif italic selection:bg-none">TechWave</span>
                        <span className="text-2xl font-black uppercase tracking-widest">NEXUS</span>
                        <span className="text-2xl font-bold tracking-tighter">Pinnacle</span>
                        <span className="text-3xl font-light">Acme<span className="font-bold text-primary">Corp</span></span>
                        <span className="text-2xl font-extrabold">Stellar</span>
                    </div>
                </div>
            </section>

            {/* Popular Categories */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Explore Popular <span className="text-gradient">Categories</span></h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {[
                        { icon: Code, title: "Web Dev", desc: "React, Node.js", color: "text-blue-400", bg: "bg-blue-400/10" },
                        { icon: PenTool, title: "UI/UX Design", desc: "Figma, Framer", color: "text-purple-400", bg: "bg-purple-400/10" },
                        { icon: Database, title: "Data Science", desc: "Python, SQL", color: "text-emerald-400", bg: "bg-emerald-400/10" },
                        { icon: Smartphone, title: "Mobile Dev", desc: "React Native", color: "text-rose-400", bg: "bg-rose-400/10" },
                        { icon: Cpu, title: "AI / ML", desc: "TensorFlow, GenAI", color: "text-amber-400", bg: "bg-amber-400/10" },
                    ].map((cat, i) => (
                        <div key={i} className="glass-card flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 p-6">
                            <div className={`p-4 rounded-xl mb-4 ${cat.bg} ${cat.color}`}>
                                <cat.icon size={32} />
                            </div>
                            <h3 className="text-lg font-bold mb-1">{cat.title}</h3>
                            <p className="text-text-muted text-sm">{cat.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Top Freelancers */}
            <section className="py-24 bg-black/40 border-y border-border-subtle">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Top Rated <span className="text-gradient">Freelancers</span></h2>
                            <p className="text-text-muted">Work with our most highly sought-after experts.</p>
                        </div>
                        <Link to="/freelancers" className="hidden sm:flex text-primary hover:text-white transition-colors items-center gap-2 font-medium">
                            View all <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Sarah J.", role: "Senior Full-Stack Engineer", rating: 4.9, jobs: 124, skills: ["React", "Node.js", "AWS"] },
                            { name: "Marcus T.", role: "Product Designer", rating: 5.0, jobs: 89, skills: ["UI/UX", "Figma", "Prototyping"] },
                            { name: "Elena R.", role: "Lead Data Scientist", rating: 4.8, jobs: 56, skills: ["Python", "Machine Learning", "SQL"] }
                        ].map((freelancer, i) => (
                            <div key={i} className="glass-card hover:border-primary/50 transition-colors p-6">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary p-1">
                                        <div className="w-full h-full bg-bg-surface rounded-full flex items-center justify-center text-xl font-bold">
                                            {freelancer.name.charAt(0)}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{freelancer.name}</h3>
                                        <p className="text-text-muted text-sm">{freelancer.role}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border-subtle">
                                    <div className="flex items-center gap-2">
                                        <Star className="text-amber-400 fill-amber-400" size={18} />
                                        <span className="font-bold">{freelancer.rating}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-text-muted text-sm">
                                        <CheckCircle size={16} className="text-success" />
                                        <span>{freelancer.jobs} completed</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {freelancer.skills.map(s => (
                                        <span key={s} className="px-3 py-1 bg-white/5 rounded-full text-xs text-text-muted">{s}</span>
                                    ))}
                                </div>

                                <button className="w-full btn btn-secondary hover:bg-white hover:text-black">
                                    Hire {freelancer.name.split(' ')[0]}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">How <span className="text-gradient">Benifit</span> Works</h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Connector Line for Desktop */}
                    <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/10 via-primary to-primary/10 -z-10" />

                    {[
                        { step: "01", title: "Post a Project", desc: "Briefly describe your project needs and budget." },
                        { step: "02", title: "Receive Proposals", desc: "Get bids from vetted, top-tier freelancers." },
                        { step: "03", title: "Hire Best Fit", desc: "Review portfolios and hire the perfect match." },
                        { step: "04", title: "Review & Pay", desc: "Approve the completed work securely." }
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center text-center relative z-10">
                            <div className="w-24 h-24 rounded-full bg-bg-surface border-4 border-bg-canvas shadow-lg flex items-center justify-center text-3xl font-black text-gradient mb-6">
                                {item.step}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-text-muted">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-24 bg-black/40 border-y border-border-subtle">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
                            <p className="text-text-muted">High-value projects looking for top talent right now.</p>
                        </div>
                        <Link to="/projects" className="hidden sm:flex text-primary hover:text-white transition-colors items-center gap-2 font-medium">
                            View all <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "SaaS Dashboard Redesign", client: "TechWave", budget: 4500, skills: ["React", "Tailwind", "Figma"] },
                            { title: "Custom CRM Development", client: "AcmeCorp", budget: 12000, skills: ["Node.js", "MongoDB", "Express"] },
                            { title: "Mobile App MVP Build", client: "NEXUS Startups", budget: 8500, skills: ["React Native", "Firebase", "UI Design"] }
                        ].map((proj, i) => (
                            <div key={i} className="glass-card hover:-translate-y-2 transition-transform duration-300 p-8 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold">{proj.title}</h3>
                                    <span className="shrink-0 px-3 py-1 bg-success/10 text-success text-sm font-black border border-success/30 rounded-lg">
                                        ${proj.budget}
                                    </span>
                                </div>
                                <p className="text-text-muted text-sm mb-6">Posted by <span className="text-white">{proj.client}</span></p>

                                <div className="flex items-center gap-2 flex-wrap mb-8 mt-auto">
                                    {proj.skills.map((s, idx) => (
                                        <span key={idx} className="px-3 py-1 bg-white/5 rounded-md text-xs font-medium text-white/80">
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                <Link to="/register" className="btn btn-primary w-full shadow-lg justify-center">
                                    Apply Now
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Stories from our <span className="text-gradient">Community</span></h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { author: "Michael B.", role: "CEO at Pinnacle", quote: "Benifit transformed how we hire. We found our lead engineer in 48 hours and the quality of work was outstanding. The escrow payment gives complete peace of mind." },
                        { author: "Jessica T.", role: "Freelance UI Designer", quote: "I've been on the platform for 6 months. Not only are the clients highly verified, but the projects are creatively fulfilling and pay what I'm actually worth." },
                        { author: "David L.", role: "CTO at TechWave", quote: "The manual vetting process Benifit uses shows. Every candidate we've interviewed through this platform has been a top 1% talent. Highly recommended." }
                    ].map((testimonial, i) => (
                        <div key={i} className="glass-card bg-bg-surface/50 p-8 relative flex flex-col">
                            <div className="flex gap-1 mb-6 text-amber-400">
                                <Star className="fill-amber-400" size={18} />
                                <Star className="fill-amber-400" size={18} />
                                <Star className="fill-amber-400" size={18} />
                                <Star className="fill-amber-400" size={18} />
                                <Star className="fill-amber-400" size={18} />
                            </div>
                            <p className="text-lg italic text-white/90 mb-8 leading-relaxed flex-grow">"{testimonial.quote}"</p>
                            <div className="mt-auto">
                                <p className="font-bold text-primary">{testimonial.author}</p>
                                <p className="text-text-muted text-sm">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Platform Features Section */}
            <section className="py-24 bg-black/40 border-y border-border-subtle">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Enterprise-Grade <span className="text-gradient">Features</span></h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: Shield, title: "Secure Payments", desc: "Funds are held securely in escrow until you approve the delivered work." },
                            { icon: CheckCircle, title: "Verified Freelancers", desc: "Every freelancer goes through a strict manual vetting process by our team." },
                            { icon: MessageSquare, title: "Real-time Messaging", desc: "Communicate seamlessly inside our platform without leaving the app." },
                            { icon: Target, title: "Milestone Tracking", desc: "Break large projects down into manageable, paid milestones." },
                            { icon: Star, title: "Rating System", desc: "Transparent review systems guarantee you know exactly who you are hiring." },
                            { icon: Activity, title: "Project Status", desc: "Monitor project pulse from 'In Progress' to 'Completed' via dashboards." },
                        ].map((f, i) => (
                            <div key={i} className="flex gap-4 items-start p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                <div className="p-3 bg-primary/20 text-primary rounded-lg shrink-0">
                                    <f.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                                    <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 relative overflow-hidden flex justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 z-0" />
                <div className="glass-card relative z-10 max-w-4xl w-full text-center border-white/20 shadow-2xl backdrop-blur-xl py-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to build something amazing?</h2>
                    <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                        Join thousands of clients and freelancers already building the future on Benifit.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/register" className="btn btn-primary text-lg px-10 py-4 shadow-lg">
                            Get Started Now
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-bg-canvas border-t border-border-subtle pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center">
                                    <span className="text-xs text-white">B</span>
                                </div>
                                Benifit
                            </h4>
                            <p className="text-text-muted text-sm">The world's premium freelance marketplace.</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">For Clients</h4>
                            <ul className="space-y-2 text-sm text-text-muted">
                                <li><Link to="/register" className="hover:text-primary transition-colors">How to Hire</Link></li>
                                <li><Link to="/projects" className="hover:text-primary transition-colors">Browse Projects</Link></li>
                                <li><Link to="/freelancers" className="hover:text-primary transition-colors">Find Talent</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">For Freelancers</h4>
                            <ul className="space-y-2 text-sm text-text-muted">
                                <li><Link to="/apply" className="hover:text-primary transition-colors">Apply to Join</Link></li>
                                <li><Link to="/projects" className="hover:text-primary transition-colors">Find Work</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-text-muted">
                                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-border-subtle text-center text-text-muted text-sm flex flex-col md:flex-row justify-between items-center gap-4">
                        <p>© {new Date().getFullYear()} Benifit Platform. All rights reserved.</p>
                        <div className="flex gap-4">
                            {/* Social placeholders */}
                            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">𝕏</span>
                            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">in</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
