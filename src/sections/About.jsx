import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
    { label: 'Fresher — Ready to Work', color: '#A78BFA', glow: 'hsla(265,83%,75%,0.35)' },
    { label: 'Data Analytics Enthusiast', color: '#34D399', glow: 'hsla(158,64%,52%,0.35)' },
    { label: 'Fast Learner & Problem Solver', color: '#60A5FA', glow: 'hsla(213,94%,68%,0.35)' },
    { label: '⚡ Mech Engineer. Chose Code.', color: '#F97316', glow: 'hsla(25,95%,53%,0.35)' },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="about" className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left — Glowing Profile Ring */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="flex items-center justify-center relative"
                    >
                        {/* Floating dots */}
                        {[
                            { top: '10%', left: '15%', size: 6, delay: 0 },
                            { top: '75%', left: '10%', size: 4, delay: 1 },
                            { top: '20%', right: '12%', size: 5, delay: 0.5 },
                            { top: '80%', right: '18%', size: 3, delay: 1.5 },
                            { top: '5%', left: '55%', size: 4, delay: 0.8 },
                            { top: '90%', left: '45%', size: 5, delay: 1.2 },
                        ].map((dot, i) => (
                            <motion.div
                                key={i}
                                className="absolute rounded-full"
                                style={{
                                    top: dot.top,
                                    left: dot.left,
                                    right: dot.right,
                                    width: dot.size,
                                    height: dot.size,
                                    background: 'var(--accent)',
                                    boxShadow: '0 0 8px var(--accent)',
                                }}
                                animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
                                transition={{ duration: 3, delay: dot.delay, repeat: Infinity }}
                            />
                        ))}

                        {/* Ambient glow */}
                        <div
                            className="absolute rounded-full blur-[80px] opacity-20"
                            style={{
                                width: '350px',
                                height: '350px',
                                background: 'radial-gradient(circle, hsla(270, 80%, 50%, 0.5), transparent 70%)',
                            }}
                        />

                        {/* Outer glowing ring */}
                        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                            <div
                                className="absolute inset-0 rounded-full"
                                style={{
                                    background: 'conic-gradient(from 0deg, hsl(270, 100%, 65%), hsl(185, 100%, 55%), hsl(270, 100%, 65%))',
                                    padding: '3px',
                                    WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))',
                                    mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))',
                                    animation: 'spin 6s linear infinite',
                                }}
                            />
                            <div
                                className="absolute rounded-full"
                                style={{ inset: '12px', border: '1px solid var(--border-subtle)' }}
                            />
                            <div
                                className="absolute rounded-full overflow-hidden flex items-center justify-center"
                                style={{
                                    inset: '16px',
                                    background: 'radial-gradient(circle at center, hsla(270, 50%, 15%, 0.8), var(--bg-primary))',
                                }}
                            >
                                <img
                                    src="/profile1.jpeg"
                                    alt="Prakash Ramu"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right — Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                            About <span className="gradient-text">Me</span>
                        </h2>
                        <div className="w-12 h-1 rounded-full mb-8" style={{ background: 'var(--accent)' }} />

                        <p className="leading-relaxed mb-5 text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                            Hi, I'm Prakash Ramu — a Mechanical Engineering student at Selvam College
                            of Technology, Namakkal, with a deep, self-driven passion for the IT sector.
                            Though my degree is in core engineering, my heart belongs to data — I
                            independently mastered Python, SQL, Power BI, and Tableau to pursue a
                            career in Data Analytics.
                        </p>
                        <p className="leading-relaxed mb-10 text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                            I believe curiosity is the best teacher. Without formal IT training, I
                            built my skills from scratch — from data cleaning and statistical analysis
                            to interactive dashboards and ETL pipelines. I'm eager, adaptable, and
                            ready to prove that passion and dedication matter more than a designation.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="flex flex-wrap gap-3"
                        >
                            {stats.map((stat, i) => (
                                <motion.span
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.7 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ duration: 0.4, delay: 0.6 + i * 0.15, type: 'spring', stiffness: 240, damping: 18 }}
                                    whileHover={{ scale: 1.07, y: -2 }}
                                    className="px-5 py-2.5 rounded-full text-sm font-semibold cursor-default select-none"
                                    style={{
                                        border: `1.5px solid ${stat.color}35`,
                                        color: stat.color,
                                        background: `${stat.color}10`,
                                        boxShadow: `0 0 12px ${stat.color}20`,
                                        transition: 'box-shadow 0.3s, background 0.3s, border-color 0.3s',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.boxShadow = `0 0 22px ${stat.glow}, 0 0 6px ${stat.color}50`;
                                        e.currentTarget.style.background = `${stat.color}18`;
                                        e.currentTarget.style.borderColor = `${stat.color}70`;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.boxShadow = `0 0 12px ${stat.color}20`;
                                        e.currentTarget.style.background = `${stat.color}10`;
                                        e.currentTarget.style.borderColor = `${stat.color}35`;
                                    }}
                                >
                                    {stat.label}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </section>
    );
}
