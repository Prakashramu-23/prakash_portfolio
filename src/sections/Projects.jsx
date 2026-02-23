import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const projects = [
    {
        title: 'Online Learning Platform Analytics',
        category: 'SQL',
        description:
            'A comprehensive MySQL-based analytics project exploring an online learning platform dataset. Analyzes student enrollment trends, course completion rates, instructor performance, revenue insights, and engagement patterns using advanced SQL queries and joins.',
        tags: ['MySQL', 'SQL', 'Data Analysis', 'Database Design'],
        link: '#',
        year: '2025',
        image: '/Online_Learning_Platform_Analytics.png',
        gradient: 'linear-gradient(135deg, #1a0533, #2d1b69, #1a0533)',
        previewGradient: 'linear-gradient(145deg, #2d1b69 0%, #4c1d95 30%, #1e1b4b 60%, #312e81 100%)',
        icon: '🎓',
    },
    {
        title: 'Online Books Shop',
        category: 'SQL',
        description:
            'A MySQL-powered online bookstore database project covering book inventory management, customer orders, sales reporting, and genre-based analytics using structured SQL queries, stored procedures, and relational schema design.',
        tags: ['MySQL', 'SQL', 'Database Design', 'E-Commerce'],
        link: '#',
        year: '2025',
        image: '/online_books_shop.png',
        gradient: 'linear-gradient(135deg, #1a0533, #3b0764, #1a0533)',
        previewGradient: 'linear-gradient(145deg, #3b0764 0%, #6d28d9 30%, #1e1b4b 60%, #4338ca 100%)',
        icon: '📚',
    },
    {
        title: 'Real Mark Sales Analysis',
        category: 'Dashboard',
        description:
            'An interactive Excel dashboard analyzing real estate market sales data. Covers regional sales trends, property type breakdown, revenue performance, and month-over-month growth metrics — all built with advanced Excel formulas, pivot tables, and dynamic charts.',
        tags: ['Excel', 'Pivot Tables', 'Dashboard', 'Data Analysis'],
        link: '#',
        year: '2025',
        image: '/Real_Mark_Sales_Analysis.png',
        gradient: 'linear-gradient(135deg, #1a0533, #2d1b69, #1a0533)',
        previewGradient: 'linear-gradient(145deg, #1e3a5f 0%, #2563eb 30%, #1e1b4b 60%, #1d4ed8 100%)',
        icon: '🏠',
    },
    {
        title: 'Yellow Flash Bike Rent',
        category: 'Web Dev',
        description:
            'A full-featured bike rental platform where users can browse available bikes, book rentals, and manage reservations. Built with a clean, responsive UI and deployed live on Vercel.',
        tags: ['Web Development', 'React', 'Vercel', 'UI/UX'],
        link: 'https://yellow-flash-bike-rent.vercel.app/',
        year: '2025',
        image: '/yellow_flash_bike_rent.png',
        gradient: 'linear-gradient(135deg, #1a1a00, #3d3300, #1a1a00)',
        previewGradient: 'linear-gradient(145deg, #3d3300 0%, #ca8a04 30%, #1a1200 60%, #a16207 100%)',
        icon: '🏍️',
    },
    {
        title: 'YellowFlash Journey Planner',
        category: 'Web Dev',
        description:
            'A train booking platform that lets users search routes, check train schedules, and book tickets seamlessly. Built with a modern responsive UI and deployed live on Vercel.',
        tags: ['Web Development', 'React', 'Vercel', 'UI/UX'],
        link: 'https://yellowflash-journey-planner.vercel.app/',
        year: '2025',
        image: '/yellowflash-journey-planner.png',
        gradient: 'linear-gradient(135deg, #1a1a00, #3d3300, #1a1a00)',
        previewGradient: 'linear-gradient(145deg, #3d3300 0%, #ca8a04 30%, #1a1200 60%, #a16207 100%)',
        icon: '🚆',
    },
    {
        title: 'E-Commerce Platform',
        category: 'Web Dev',
        description:
            'A fully functional e-commerce web platform with product listings, category filtering, shopping cart, and a clean checkout flow. Built with a modern responsive design and hosted on GitHub Pages.',
        tags: ['HTML', 'CSS', 'JavaScript', 'E-Commerce'],
        link: 'https://prakashramu-23.github.io/E-com/',
        year: '2025',
        image: '/E-commerce.png',
        gradient: 'linear-gradient(135deg, #001a0f, #003d1f, #001a0f)',
        previewGradient: 'linear-gradient(145deg, #003d1f 0%, #16a34a 30%, #052e16 60%, #15803d 100%)',
        icon: '🛒',
    },
    {
        title: 'Covid-19 Dashboard',
        category: 'Dashboard',
        description:
            'An Excel dashboard providing a comprehensive visual analysis of Covid-19 data. Covers total cases, deaths, recovery rates, and country-wise breakdowns with dynamic charts, slicers, and pivot tables for interactive exploration of global pandemic trends.',
        tags: ['Excel', 'Pivot Tables', 'Dashboard', 'Data Visualization'],
        link: '#',
        year: '2025',
        image: '/Covid_19.png',
        gradient: 'linear-gradient(135deg, #1a0533, #2d1b69, #1a0533)',
        previewGradient: 'linear-gradient(145deg, #2d1b69 0%, #4f46e5 30%, #1e1b4b 60%, #3730a3 100%)',
        icon: '🦠',
    },
];

const categories = ['All', 'SQL', 'Dashboard', 'Web Dev'];

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);

    const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

    return (
        <section id="projects" className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        Projects <span className="gradient-text">Selected</span>
                    </h2>
                    <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
                        A combination of data analysis, insightful visualization, and clean code.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap gap-3 mb-14"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                            style={{
                                background: filter === cat
                                    ? 'var(--accent)'
                                    : 'var(--bg-card)',
                                color: filter === cat ? '#fff' : 'var(--text-secondary)',
                                border: `1px solid ${filter === cat ? 'var(--accent)' : 'var(--border-subtle)'}`,
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Project Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                                style={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-subtle)',
                                }}
                                onClick={() => setSelected(project)}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-hover)';
                                    e.currentTarget.style.boxShadow = '0 20px 60px var(--card-hover-shadow)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* Preview Area */}
                                <div
                                    className="relative h-64 overflow-hidden flex items-center justify-center"
                                    style={{ background: project.previewGradient }}
                                >
                                    {project.image ? (
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <>
                                            <span className="text-6xl group-hover:scale-110 transition-transform duration-500 select-none">
                                                {project.icon}
                                            </span>
                                            <div
                                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                style={{
                                                    background: 'linear-gradient(135deg, transparent 30%, hsla(270,100%,65%,0.08) 50%, transparent 70%)',
                                                }}
                                            />
                                        </>
                                    )}
                                </div>

                                {/* Card Footer */}
                                <div className="p-5 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{project.title}</h3>
                                        <p className="text-xs mt-1" style={{ color: 'var(--accent)' }}>{project.category}</p>
                                    </div>
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                                        style={{
                                            background: 'hsla(270, 100%, 65%, 0.1)',
                                            border: '1px solid var(--border-subtle)',
                                            color: 'var(--accent)',
                                        }}
                                    >
                                        <ArrowUpRight size={18} />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* ── Project Detail Modal ── */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        style={{ background: 'hsla(0, 0%, 0%, 0.7)', backdropFilter: 'blur(8px)' }}
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl"
                            style={{
                                background: 'var(--bg-card-solid)',
                                border: '1px solid var(--border-subtle)',
                                boxShadow: '0 32px 80px hsla(270, 100%, 20%, 0.4)',
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close */}
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                                style={{
                                    background: 'hsla(0, 0%, 0%, 0.5)',
                                    backdropFilter: 'blur(8px)',
                                    color: '#fff',
                                }}
                            >
                                <X size={18} />
                            </button>

                            {/* Preview image area */}
                            <div
                                className="w-full h-72 sm:h-80 flex items-center justify-center relative overflow-hidden"
                                style={{ background: selected.previewGradient }}
                            >
                                {selected.image ? (
                                    <img
                                        src={selected.image}
                                        alt={selected.title}
                                        className="w-full h-full object-cover object-top"
                                    />
                                ) : (
                                    <span className="text-7xl select-none">{selected.icon}</span>
                                )}
                            </div>

                            {/* Details */}
                            <div className="p-8">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                                    <div>
                                        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--accent)' }}>
                                            {selected.category}
                                        </p>
                                        <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {selected.title}
                                        </h3>
                                    </div>
                                    <a
                                        href={selected.link}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium shrink-0 transition-all hover:scale-105"
                                        style={{
                                            border: '1px solid var(--border-subtle)',
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        Visit Website
                                        <ArrowUpRight size={16} />
                                    </a>
                                </div>

                                <div className="grid sm:grid-cols-3 gap-8">
                                    <div className="sm:col-span-2">
                                        <h4 className="text-sm font-bold mb-3" style={{ color: 'var(--text-primary)' }}>About the Project</h4>
                                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            {selected.description}
                                        </p>
                                    </div>
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--text-primary)' }}>
                                                Technology
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {selected.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="text-xs px-3 py-1 rounded-full"
                                                        style={{
                                                            background: 'hsla(270, 100%, 65%, 0.1)',
                                                            border: '1px solid var(--border-subtle)',
                                                            color: 'var(--accent)',
                                                        }}
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--text-primary)' }}>
                                                Year
                                            </h4>
                                            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{selected.year}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
