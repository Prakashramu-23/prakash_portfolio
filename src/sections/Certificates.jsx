import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';

const certificates = [
    {
        title: 'AI Workshop Certificate',
        issuer: 'Workshop',
        date: '2024',
        icon: '🧠',
        gradient: 'linear-gradient(145deg, #1e1b4b, #4c1d95, #2d1b69)',
        image: '/Certificates/AI-Workshop.jpeg',
        link: '#',
    },
    {
        title: 'IC Engines',
        issuer: 'NPTEL',
        date: '2024',
        icon: '⚙️',
        gradient: 'linear-gradient(145deg, #3b0764, #7c3aed, #4c1d95)',
        image: '/Certificates/IC_Engine NPTEL Course.png',
        link: '#',
    },
    {
        title: 'Ticket Booking Website',
        issuer: 'Project',
        date: '2024',
        icon: '🎫',
        gradient: 'linear-gradient(145deg, #1e1b4b, #312e81, #4338ca)',
        image: '/Certificates/Ticket_booking_website_based_certificate.jpeg',
        link: '#',
    },
    {
        title: 'Web Development (Code Bind Tech)',
        issuer: 'Code Bind Tech',
        date: '2023',
        icon: '�',
        gradient: 'linear-gradient(145deg, #2d1b69, #5b21b6, #4c1d95)',
        image: '/Certificates/WD-Code_Bind_tech.jpeg',
        link: '#',
    },
    {
        title: 'Web Development Fundamentals',
        issuer: 'Web Dev',
        date: '2023',
        icon: '🌐',
        gradient: 'linear-gradient(145deg, #1e1b4b, #4338ca, #312e81)',
        image: '/Certificates/Web_development.jpeg',
        link: '#',
    },
    {
        title: 'Web Development Training',
        issuer: 'Training',
        date: '2023',
        icon: '�',
        gradient: 'linear-gradient(145deg, #3b0764, #6d28d9, #4c1d95)',
        image: '/Certificates/Web_development_tt.jpeg',
        link: '#',
    },
];

export default function Certificates() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [selected, setSelected] = useState(null);

    return (
        <section id="certificates" className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-6"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        My <span className="gradient-text">Certificates</span>
                    </h2>
                    <div className="w-14 h-1 rounded-full mx-auto mt-4" style={{ background: 'var(--accent)' }} />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="text-center max-w-2xl mx-auto mb-16 text-[15px] leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                >
                    Continuous learning is my superpower. Here are some of the certifications
                    and workshops I've completed to sharpen my technical skills.
                </motion.p>

                {/* Cards Grid — 3 columns on desktop, 1 on mobile */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {certificates.map((cert, i) => (
                            <motion.div
                                key={cert.title}
                                layout
                                onClick={() => setSelected(cert)}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                                className="group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.03]"
                                style={{
                                    background: 'var(--bg-card)',
                                    border: '1px solid var(--border-subtle)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-hover)';
                                    e.currentTarget.style.boxShadow = '0 16px 48px var(--card-hover-shadow)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                {/* Gradient banner */}
                                <div
                                    className="relative h-48 overflow-hidden flex items-center justify-center p-2"
                                    style={{ background: cert.gradient }}
                                >
                                    {cert.image ? (
                                        <div className="w-full h-full relative rounded-xl overflow-hidden shadow-lg border border-white/10 group-hover:border-white/20 transition-colors">
                                            <img
                                                src={cert.image}
                                                alt={cert.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                                        </div>
                                    ) : (
                                        <>
                                            <span className="text-5xl group-hover:scale-110 transition-transform duration-500">
                                                {cert.icon}
                                            </span>
                                            <div
                                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                style={{
                                                    background: 'linear-gradient(135deg, transparent 30%, hsla(270,100%,65%,0.15) 50%, transparent 70%)',
                                                }}
                                            />
                                        </>
                                    )}
                                    {/* External link icon */}
                                    <div
                                        className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl"
                                        style={{ background: 'hsla(0, 0%, 0%, 0.5)', backdropFilter: 'blur(8px)' }}
                                    >
                                        <ExternalLink size={14} className="text-white" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Award size={16} style={{ color: 'var(--accent)' }} />
                                        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
                                            {cert.issuer}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold leading-snug mb-3" style={{ color: 'var(--text-primary)' }}>
                                        {cert.title}
                                    </h3>
                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                        Issued: {cert.date}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* ── Certificate Detail Modal ── */}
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
                            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl"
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

                            {/* Preview image area full size */}
                            <div
                                className="w-full flex items-center justify-center relative p-8 sm:p-12 overflow-hidden"
                                style={{ background: selected.gradient }}
                            >
                                {selected.image ? (
                                    <img
                                        src={selected.image}
                                        alt={selected.title}
                                        className="w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-white/10"
                                    />
                                ) : (
                                    <span className="text-9xl py-20 select-none">{selected.icon}</span>
                                )}
                            </div>

                            {/* Details bar at bottom */}
                            <div className="p-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Award size={18} style={{ color: 'var(--accent)' }} />
                                        <span className="text-sm font-bold tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
                                            {selected.issuer}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {selected.title}
                                    </h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--text-primary)' }}>Year</p>
                                    <p className="text-base" style={{ color: 'var(--text-secondary)' }}>{selected.date}</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
