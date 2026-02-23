import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const articles = [
    {
        title: 'Generative AI: The New Creative Frontier',
        category: 'Generative AI',
        gradient: 'linear-gradient(145deg, #1e1b4b, #4c1d95, #2d1b69)',
        image: '/learning_gen_ai_1771853321158.png',
        icon: '🧠',
    },
    {
        title: 'AI & Machine Learning: Future Intelligence Hub',
        category: 'AIML',
        gradient: 'linear-gradient(145deg, #1e1b4b, #312e81, #4338ca)',
        image: '/learning_aiml_1771853660448.png',
        icon: '🤖',
    },
    {
        title: 'Modern Web Development Ecosystems',
        category: 'Web Development',
        gradient: 'linear-gradient(145deg, #3b0764, #7c3aed, #4c1d95)',
        image: '/learning_webdev_1771853483765.png',
        icon: '💻',
    },
];

export default function Learning() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        Learning <span className="gradient-text">Latest</span>
                    </h2>
                </motion.div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    {articles.map((article, i) => (
                        <motion.a
                            key={article.title}
                            href="#"
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                            className="group block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.03]"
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
                            {/* Image area */}
                            <div
                                className="relative h-52 overflow-hidden flex items-center justify-center"
                                style={{ background: article.gradient }}
                            >
                                {article.image ? (
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <>
                                        <span className="text-6xl group-hover:scale-110 transition-transform duration-500">
                                            {article.icon}
                                        </span>
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                            style={{
                                                background: 'linear-gradient(135deg, transparent 30%, hsla(270,100%,65%,0.1) 50%, transparent 70%)',
                                            }}
                                        />
                                    </>
                                )}
                            </div>

                            {/* Text */}
                            <div className="p-5">
                                <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: 'var(--accent)' }}>
                                    {article.category}
                                </p>
                                <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                                    {article.title}
                                </h3>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}