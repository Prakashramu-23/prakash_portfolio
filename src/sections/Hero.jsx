import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Eye } from 'lucide-react';
import { Github, Linkedin } from 'lucide-react';
import { LeetCodeIcon, HackerRankIcon, InstagramIcon } from '../components/SocialIcon';

const roles = ['Data Analyst', 'Java Developer', 'SQL Expert', 'Dashboard Designer', 'Python Developer', 'Insight Hunter'];

const socials = [
    { icon: Github, href: 'https://github.com/Prakashramu-23?subject=Github.com/Prakashramu-23', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/prakash-ramu2302?', label: 'LinkedIn' },
    { icon: LeetCodeIcon, href: 'https://leetcode.com/u/silentsoul1254899/', label: 'LeetCode' },
    { icon: HackerRankIcon, href: 'https://www.hackerrank.com/profile/silentsoul459', label: 'HackerRank' },
    { icon: InstagramIcon, href: 'https://www.instagram.com/_prakash__ramanathan__?igsh=aHV0NmxhdTZlODQ=', label: 'Instagram' },
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout;

        if (!isDeleting && text === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && text === '') {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            timeout = setTimeout(() => {
                setText(
                    isDeleting
                        ? currentRole.substring(0, text.length - 1)
                        : currentRole.substring(0, text.length + 1)
                );
            }, isDeleting ? 50 : 100);
        }

        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex]);

    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24">
            {/* Background glow orbs */}
            <div
                className="absolute rounded-full blur-[150px] opacity-30"
                style={{
                    width: '600px',
                    height: '600px',
                    top: '5%',
                    left: '15%',
                    background: 'radial-gradient(circle, hsla(270, 80%, 45%, 0.5), transparent 70%)',
                }}
            />
            <div
                className="absolute rounded-full blur-[120px] opacity-20"
                style={{
                    width: '500px',
                    height: '500px',
                    top: '10%',
                    right: '10%',
                    background: 'radial-gradient(circle, hsla(285, 70%, 40%, 0.4), transparent 70%)',
                }}
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left — Text Content */}
                <div className="order-2 lg:order-1">
                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-sm sm:text-base font-medium tracking-wider uppercase mb-4"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        HELLO, This is
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-3"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        <span className="gradient-text">Prakash Ramu</span>
                    </motion.h1>

                    {/* Typing Role */}
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        <span className="typing-cursor font-mono">{text}</span>
                    </motion.h2>

                    {/* Divider line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="h-px w-full max-w-md mb-5"
                        style={{ background: 'linear-gradient(to right, var(--accent), transparent)', transformOrigin: 'left' }}
                    />

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                        className="text-sm sm:text-base max-w-lg mb-8 leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Data Analyst transforming raw data into actionable insights with
                        Python, SQL, and powerful visualization tools.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.9 }}
                        className="flex flex-wrap items-center gap-4 mb-10"
                    >
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm bg-gradient-to-r from-accent-purple to-accent-violet text-white hover:shadow-xl hover:shadow-accent-purple/30 transition-all duration-300 hover:scale-105"
                        >
                            <Eye size={18} />
                            Hire Me
                            <ArrowDown size={16} />
                        </a>
                        <a
                            href="https://drive.google.com/file/d/1hW34vOEHQLKwpnNi6Os9VDVe9ZKsS4WH/view?usp=drive_link"
                            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm border border-gray-700 text-gray-300 hover:border-accent-purple/50 hover:text-white transition-all duration-300"
                        >
                            <Download size={16} />
                            Download CV
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                        >
                            View My Work
                            <ArrowRight size={16} />
                        </a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.1 }}
                        className="flex items-center gap-4"
                    >
                        {socials.map(({ icon: Icon, href, label }, i) => (
                            <motion.a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: 1.2 + i * 0.1, type: 'spring' }}
                                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                style={{
                                    border: '1px solid var(--border-subtle)',
                                    color: 'var(--text-secondary)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--accent)';
                                    e.currentTarget.style.borderColor = 'var(--accent)';
                                    e.currentTarget.style.color = '#fff';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                    e.currentTarget.style.color = 'var(--text-secondary)';
                                }}
                                title={label}
                            >
                                <Icon size={20} />
                            </motion.a>
                        ))}
                    </motion.div>
                </div>

                {/* Right — Profile Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex justify-center lg:justify-end order-1 lg:order-2"
                >
                    <div className="relative group" style={{ width: 'clamp(280px, 26vw, 420px)', height: 'clamp(330px, 32vw, 500px)' }}>
                        {/* Accent border frame — offset for depth */}
                        <div
                            className="absolute rounded-2xl transition-all duration-500"
                            style={{
                                inset: '-8px',
                                border: '4px solid var(--accent)',
                                borderRadius: '1.2rem',
                                transform: 'translate(12px, 12px)',
                                zIndex: 0,
                            }}
                        />
                        {/* Main image */}
                        <div
                            className="relative overflow-hidden rounded-2xl transition-transform duration-500 ease-out group-hover:translate-x-[12px] group-hover:translate-y-[12px]"
                            style={{
                                width: '100%',
                                height: '100%',
                                zIndex: 1,
                                boxShadow: '0 20px 60px hsla(270, 60%, 20%, 0.4)',
                            }}
                        >
                            <img
                                src="/profile.jpg"
                                alt="Prakash Ramu"
                                className="w-full h-full"
                                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                            />
                        </div>
                        {/* Glow behind image */}
                        <div
                            className="absolute rounded-full blur-[80px] opacity-40"
                            style={{
                                width: '70%',
                                height: '70%',
                                top: '20%',
                                left: '15%',
                                background: 'var(--accent)',
                                zIndex: -1,
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

