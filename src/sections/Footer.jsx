import { Linkedin, Github, ArrowUp } from 'lucide-react';

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Footer() {
    return (
        <footer className="pt-16 pb-6 relative" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--accent-glow), transparent)' }} />

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 mb-14">
                    {/* Brand */}
                    <div>
                        <a href="#home">
                            <span className="text-lg font-bold italic tracking-wide" style={{ color: 'var(--accent)' }}>
                                Prakash
                            </span>
                        </a>
                        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                            Transforming raw data into meaningful insights through clean analysis,
                            interactive dashboards, and data-driven storytelling using the latest tools and techniques.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { icon: Github, href: 'https://github.com/', label: 'GitHub' },
                                { icon: Linkedin, href: 'https://www.linkedin.com/in/prakash-ramu2302?', label: 'LinkedIn' },
                                {
                                    icon: () => (
                                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                            <circle cx="12" cy="12" r="4.5" />
                                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                        </svg>
                                    ),
                                    href: 'https://www.instagram.com/_prakash__ramanathan__?igsh=aHV0NmxhdTZlODQ=',
                                    label: 'Instagram',
                                },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={label}
                                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                                    style={{
                                        background: 'linear-gradient(135deg, hsla(270, 100%, 55%, 0.25), hsla(290, 100%, 50%, 0.25))',
                                        border: '1px solid hsla(270, 100%, 65%, 0.15)',
                                        color: 'var(--accent)',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))';
                                        e.currentTarget.style.color = '#fff';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, hsla(270, 100%, 55%, 0.25), hsla(290, 100%, 50%, 0.25))';
                                        e.currentTarget.style.color = 'var(--accent)';
                                    }}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-5" style={{ color: 'var(--text-primary)' }}>Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-sm transition-colors duration-300"
                                        style={{ color: 'var(--text-secondary)' }}
                                        onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                                        onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Get In Touch */}
                    <div>
                        <h4 className="font-bold text-lg mb-5" style={{ color: 'var(--text-primary)' }}>Get In Touch</h4>
                        <div className="space-y-4">
                            <div>
                                <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>Email:</span>
                                <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>prakashramanathan2302@gmail.com</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium" style={{ color: 'var(--accent)' }}>Location:</span>
                                <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>India</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
                    style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} Prakash Ramu. All rights reserved.
                    </p>
                    <a
                        href="#home"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:scale-105"
                        style={{
                            background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))',
                            boxShadow: '0 2px 12px var(--accent-glow)',
                        }}
                    >
                        Back to Top
                        <ArrowUp size={16} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
