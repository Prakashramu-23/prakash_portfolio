import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { LeetCodeIcon, HackerRankIcon, InstagramIcon } from '../components/SocialIcon';

const tools = [
    'JAVA', 'PYTHON', 'SQL', 'POWER BI', 'TABLEAU', 'PANDAS', 'NUMPY',
    'MATPLOTLIB', 'EXCEL', 'JUPYTER', 'MYSQL', 'POSTGRESQL', 'SEABORN',
    'SCIKIT-LEARN', 'GIT', 'STATISTICS',
];

const socials = [
    { icon: Github, href: 'https://github.com/Prakashramu-23?subject=Github.com/Prakashramu-23', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/prakash-ramu2302?', label: 'LinkedIn' },
    { icon: LeetCodeIcon, href: 'https://leetcode.com/u/silentsoul1254899/', label: 'LeetCode' },
    { icon: HackerRankIcon, href: 'https://www.hackerrank.com/profile/silentsoul459', label: 'HackerRank' },
    { icon: InstagramIcon, href: 'https://www.instagram.com/_prakash__ramanathan__?igsh=aHV0NmxhdTZlODQ=', label: 'Instagram' },
];

export default function Arsenal() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [time, setTime] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                    timeZone: 'Asia/Kolkata',
                })
            );
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const marqueeItems = [...tools, ...tools];

    return (
        <section className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        My <span className="gradient-text">Arsenal</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-5">
                    {/* Card 1 — Main Technologies */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="md:col-span-2 rounded-2xl p-6 pb-0 overflow-hidden flex flex-col justify-between"
                        style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            minHeight: '220px',
                        }}
                    >
                        <div>
                            <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Main Technologies</h3>
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Tools I use to analyze and visualize data.</p>
                        </div>
                        <div className="relative mt-6 -mx-6 overflow-hidden">
                            <div className="absolute left-0 top-0 bottom-0 w-20 z-10" style={{
                                background: `linear-gradient(to right, var(--fade-bg), transparent)`,
                            }} />
                            <div className="absolute right-0 top-0 bottom-0 w-20 z-10" style={{
                                background: `linear-gradient(to left, var(--fade-bg), transparent)`,
                            }} />
                            <div className="flex whitespace-nowrap animate-marquee pb-6">
                                {marqueeItems.map((tool, i) => (
                                    <span
                                        key={i}
                                        className="text-3xl sm:text-4xl font-extrabold mx-4 tracking-wider"
                                        style={{ color: 'var(--marquee-text)' }}
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2 — Based In */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="rounded-2xl p-6 flex flex-col justify-between"
                        style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            minHeight: '220px',
                        }}
                    >
                        <div>
                            <div
                                className="w-10 h-10 rounded-full mb-4 flex items-center justify-center"
                                style={{
                                    background: 'radial-gradient(circle, hsl(150, 100%, 50%), hsl(150, 80%, 30%))',
                                    boxShadow: '0 0 16px hsla(150, 100%, 50%, 0.3)',
                                }}
                            >
                                <div className="w-3 h-3 rounded-full bg-white/80" />
                            </div>
                            <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Based in</h3>
                            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>India</p>
                        </div>
                        <div>
                            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Local Time</p>
                            <p className="text-3xl font-bold font-mono" style={{ color: 'var(--text-primary)' }}>{time}</p>
                        </div>
                    </motion.div>

                    {/* Card 3 — Open for Projects (animated) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden"
                        style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                            minHeight: '200px',
                        }}
                    >
                        {/* Animated green glow border pulse */}
                        <motion.div
                            className="absolute inset-0 rounded-2xl pointer-events-none"
                            animate={{ opacity: [0, 0.7, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                            style={{
                                border: '1.5px solid hsla(140, 80%, 50%, 0.55)',
                                borderRadius: '1rem',
                                boxShadow: '0 0 24px hsla(140, 80%, 50%, 0.1) inset',
                            }}
                        />

                        {/* Status badge with pulsing rings */}
                        <div className="flex items-center gap-3 relative z-10">
                            <div className="relative flex items-center justify-center" style={{ width: 22, height: 22 }}>
                                {/* Ring 1 */}
                                <motion.span
                                    className="absolute rounded-full"
                                    animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
                                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                                    style={{ width: 10, height: 10, background: 'hsl(140, 80%, 50%)' }}
                                />
                                {/* Ring 2 */}
                                <motion.span
                                    className="absolute rounded-full"
                                    animate={{ scale: [1, 2], opacity: [0.4, 0] }}
                                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
                                    style={{ width: 10, height: 10, background: 'hsl(140, 80%, 50%)' }}
                                />
                                {/* Core dot */}
                                <span
                                    className="w-2.5 h-2.5 rounded-full relative z-10"
                                    style={{ background: 'hsl(140, 80%, 50%)' }}
                                />
                            </div>

                            {/* Floating label */}
                            <motion.span
                                animate={{ y: [0, -3, 0] }}
                                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                                className="text-xs font-bold tracking-widest uppercase"
                                style={{ color: 'var(--text-primary)' }}
                            >
                                Open for Projects
                            </motion.span>
                        </div>

                        {/* Social icons — staggered spring pop + hover lift */}
                        <div className="flex items-center gap-2 mt-6 flex-wrap relative z-10">
                            {socials.map(({ icon: Icon, href, label }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={label}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ type: 'spring', stiffness: 280, damping: 16, delay: 0.5 + i * 0.08 }}
                                    whileHover={{ scale: 1.28, y: -4 }}
                                    whileTap={{ scale: 0.88 }}
                                    className="w-9 h-9 rounded-full flex items-center justify-center"
                                    style={{
                                        color: 'var(--text-muted)',
                                        background: 'hsla(270,100%,65%,0.06)',
                                        border: '1px solid var(--border-subtle)',
                                        transition: 'color 0.25s, border-color 0.25s, background 0.25s',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.color = 'var(--accent)';
                                        e.currentTarget.style.borderColor = 'var(--accent)';
                                        e.currentTarget.style.background = 'hsla(270,100%,65%,0.14)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.color = 'var(--text-muted)';
                                        e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                        e.currentTarget.style.background = 'hsla(270,100%,65%,0.06)';
                                    }}
                                >
                                    <Icon size={16} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Card 4 — Quote */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="md:col-span-2 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between"
                        style={{
                            background: 'linear-gradient(135deg, hsl(270, 100%, 50%), hsl(240, 80%, 55%))',
                            minHeight: '200px',
                        }}
                    >
                        <div
                            className="absolute top-4 right-6 text-8xl font-serif leading-none"
                            style={{ color: 'hsla(0, 0%, 100%, 0.1)' }}
                        >
                            "
                        </div>
                        <blockquote className="relative z-10">
                            <p className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                                "Without data, you're just another person with an opinion."
                            </p>
                        </blockquote>
                        <p className="text-sm text-white/70 mt-4 relative z-10">— W. Edwards Deming</p>
                    </motion.div>
                </div>
            </div>

            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
        </section>
    );
}
