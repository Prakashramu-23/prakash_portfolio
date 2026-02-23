import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    SiPython, SiMysql, SiPostgresql, SiPandas,
    SiNumpy, SiJupyter, SiTableau,
    SiGit, SiGithub, SiKaggle, SiPlotly,
} from 'react-icons/si';
import { FaChartBar, FaDatabase, FaFileExcel, FaJava } from 'react-icons/fa';
import { TbBrandVscode } from 'react-icons/tb';
import { MdAutoGraph } from 'react-icons/md';

const skills = [
    { name: 'Python', icon: SiPython, color: '#3B82F6' },
    { name: 'Java', icon: FaJava, color: '#ED8B00' },
    { name: 'MySQL', icon: SiMysql, color: '#F59E0B' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#60A5FA' },
    { name: 'Pandas', icon: SiPandas, color: '#A78BFA' },
    { name: 'NumPy', icon: SiNumpy, color: '#34D399' },
    { name: 'ML / AI', icon: MdAutoGraph, color: '#F97316' },
    { name: 'Jupyter', icon: SiJupyter, color: '#FB923C' },
    { name: 'Tableau', icon: SiTableau, color: '#E879F9' },
    { name: 'Power BI', icon: FaChartBar, color: '#FACC15' },
    { name: 'Plotly', icon: SiPlotly, color: '#22D3EE' },
    { name: 'Excel', icon: FaFileExcel, color: '#4ADE80' },
    { name: 'SQL', icon: FaDatabase, color: '#F87171' },
    { name: 'Git', icon: SiGit, color: '#EF4444' },
    { name: 'GitHub', icon: SiGithub, color: '#E2E8F0' },
    { name: 'Kaggle', icon: SiKaggle, color: '#38BDF8' },
    { name: 'VS Code', icon: TbBrandVscode, color: '#818CF8' },
];

export default function Skills() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="skills" className="py-28 relative" ref={ref}>
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-6"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        My <span className="gradient-text">Skills</span>
                    </h2>
                    <p className="mt-4 text-sm max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        A full toolkit of technologies I use to analyze, visualize, and tell stories with data.
                    </p>
                </motion.div>

                {/* Icon grid */}
                <div className="mt-14 flex flex-wrap justify-center gap-4">
                    {skills.map((skill, i) => {
                        const Icon = skill.icon;
                        return (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 30, scale: 0.8 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                                transition={{
                                    duration: 0.45,
                                    delay: i * 0.06,
                                    type: 'spring',
                                    stiffness: 220,
                                    damping: 20,
                                }}
                                whileHover={{ scale: 1.12, y: -6 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex flex-col items-center gap-2.5 px-6 py-5 rounded-2xl cursor-default select-none"
                                style={{
                                    background: 'hsla(0,0%,100%,0.04)',
                                    border: `1px solid ${skill.color}28`,
                                    boxShadow: `0 2px 16px ${skill.color}18`,
                                    transition: 'box-shadow 0.3s, border-color 0.3s, background 0.3s',
                                    minWidth: 100,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = `0 8px 36px ${skill.color}45`;
                                    e.currentTarget.style.borderColor = `${skill.color}60`;
                                    e.currentTarget.style.background = `${skill.color}12`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = `0 2px 16px ${skill.color}18`;
                                    e.currentTarget.style.borderColor = `${skill.color}28`;
                                    e.currentTarget.style.background = 'hsla(0,0%,100%,0.04)';
                                }}
                            >
                                {/* Floating colored icon */}
                                <motion.div
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{
                                        duration: 2.5 + (i % 5) * 0.45,
                                        repeat: Infinity,
                                        repeatType: 'mirror',
                                        ease: 'easeInOut',
                                        delay: (i * 0.28) % 2,
                                    }}
                                >
                                    <Icon
                                        size={40}
                                        style={{
                                            color: skill.color,
                                            filter: `drop-shadow(0 0 8px ${skill.color}80)`,
                                        }}
                                    />
                                </motion.div>

                                {/* Skill name */}
                                <span
                                    className="text-xs font-semibold tracking-wide text-center"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {skill.name}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
