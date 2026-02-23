import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, BookOpen } from 'lucide-react';

const education = [
    {
        degree: 'B.E. — Mechanical Engineering',
        year: '2022 – 2026',
        institution: 'Selvam College of Technology (Autonomous)',
        location: 'Namakkal',
        icon: GraduationCap,
        accent: '#A78BFA',
        description:
            'Pursuing a Bachelor of Engineering in Mechanical Engineering. Though rooted in core engineering, Prakash developed a strong, self-driven passion for the IT sector — independently mastering Python, SQL, Power BI, and Data Analytics to pivot his career toward data and technology.',
    },
    {
        degree: 'HSC — Higher Secondary Certificate',
        year: '2022',
        institution: 'N S M VPS Hr Sec School',
        location: 'Devakottai',
        icon: BookOpen,
        accent: '#34D399',
        description:
            'Completed Higher Secondary education with strong academics in Mathematics and Computer Science. Developed a keen interest in data and technology.',
    },
    {
        degree: 'SSLC — Secondary School Leaving Certificate',
        year: '2020',
        institution: 'N S M VPS Hr Sec School',
        location: 'Devakottai',
        icon: BookOpen,
        accent: '#60A5FA',
        description:
            'Completed Secondary schooling with distinction. Built a solid foundation in science and mathematics that drives analytical thinking.',
    },
];

export default function Education() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="experience" className="py-28 relative" ref={ref}>
            <div className="max-w-4xl mx-auto px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        My <span className="gradient-text">Education</span>
                    </h2>
                    <p className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                        Academic milestones that shaped my analytical mindset
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div
                        className="absolute left-[19px] top-2 bottom-2 w-px"
                        style={{ background: 'var(--border-subtle)' }}
                    />

                    <div className="space-y-14">
                        {education.map((edu, i) => {
                            const Icon = edu.icon;
                            return (
                                <motion.div
                                    key={edu.degree}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                                    className="relative pl-14"
                                >
                                    {/* Animated icon dot */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={isInView ? { scale: 1 } : {}}
                                        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 + i * 0.15 }}
                                        className="absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center"
                                        style={{
                                            background: `${edu.accent}18`,
                                            border: `2px solid ${edu.accent}50`,
                                            boxShadow: `0 0 14px ${edu.accent}35`,
                                        }}
                                    >
                                        <Icon size={18} style={{ color: edu.accent }} />
                                    </motion.div>

                                    {/* Card */}
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        transition={{ duration: 0.2 }}
                                        className="rounded-2xl p-6"
                                        style={{
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border-subtle)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = `${edu.accent}40`;
                                            e.currentTarget.style.boxShadow = `0 4px 24px ${edu.accent}18`;
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                            e.currentTarget.style.boxShadow = 'none';
                                        }}
                                    >
                                        {/* Degree + Year */}
                                        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                                            <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                                {edu.degree}
                                            </h3>
                                            <span
                                                className="text-xs font-semibold px-3 py-1 rounded-full shrink-0"
                                                style={{
                                                    background: `${edu.accent}18`,
                                                    color: edu.accent,
                                                    border: `1px solid ${edu.accent}35`,
                                                }}
                                            >
                                                {edu.year}
                                            </span>
                                        </div>

                                        {/* Institution + Location */}
                                        <p className="text-sm font-semibold mb-1" style={{ color: edu.accent }}>
                                            {edu.institution}
                                        </p>
                                        <p className="text-xs mb-4 tracking-wide" style={{ color: 'var(--text-muted)' }}>
                                            📍 {edu.location}
                                        </p>

                                        {/* Description */}
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            {edu.description}
                                        </p>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
