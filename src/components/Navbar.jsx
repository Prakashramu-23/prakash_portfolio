import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out"
            style={{
                padding: scrolled ? '10px 0' : '0',
            }}
        >
            <div
                className="transition-all duration-500 ease-in-out flex items-center justify-between"
                style={{
                    maxWidth: scrolled ? '900px' : '100%',
                    margin: '0 auto',
                    padding: scrolled ? '12px 28px' : '20px 40px',
                    borderRadius: scrolled ? '9999px' : '0',
                    background: scrolled
                        ? 'hsla(0, 0%, 4%, 0.85)'
                        : 'transparent',
                    backdropFilter: scrolled ? 'blur(20px)' : 'none',
                    border: scrolled
                        ? '1px solid hsla(270, 100%, 65%, 0.08)'
                        : '1px solid transparent',
                    boxShadow: scrolled
                        ? '0 8px 32px hsla(0, 0%, 0%, 0.5), inset 0 1px 0 hsla(270, 100%, 65%, 0.06)'
                        : 'none',
                }}
            >
                {/* Logo */}
                <a href="#home">
                    <span className="text-lg font-bold italic tracking-wide" style={{ color: 'var(--accent)' }}>
                        Prakash
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-7">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium transition-colors duration-300"
                            style={{ color: 'hsla(0, 0%, 100%, 0.55)' }}
                            onMouseEnter={(e) => (e.target.style.color = '#fff')}
                            onMouseLeave={(e) => (e.target.style.color = 'hsla(0, 0%, 100%, 0.55)')}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Hire Me + Mobile toggle */}
                <div className="flex items-center gap-3">
                    <a
                        href="#contact"
                        className="hidden md:inline-flex text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300 hover:scale-105"
                        style={{
                            border: '1.5px solid hsla(0, 0%, 100%, 0.9)',
                            color: '#fff',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#fff';
                            e.target.style.color = '#000';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = '#fff';
                        }}
                    >
                        Hire Me
                    </a>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 rounded-lg transition-colors"
                        style={{ color: '#fff' }}
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="mt-2 mx-4 rounded-2xl overflow-hidden"
                        style={{
                            background: 'hsla(0, 0%, 4%, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid hsla(270, 100%, 65%, 0.08)',
                        }}
                    >
                        <div className="px-6 py-4 flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="py-2 text-sm transition-colors"
                                    style={{ color: 'hsla(0, 0%, 100%, 0.6)' }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setIsOpen(false)}
                                className="mt-2 text-center text-sm font-semibold px-5 py-2.5 rounded-full"
                                style={{ border: '1.5px solid hsla(0, 0%, 100%, 0.9)', color: '#fff' }}
                            >
                                Hire Me
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
