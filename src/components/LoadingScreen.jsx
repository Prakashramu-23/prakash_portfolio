import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => onComplete(), 400);
                    return 100;
                }
                // Accelerate near end for a natural feel
                const increment = prev < 60 ? Math.random() * 3 + 1 : Math.random() * 5 + 2;
                return Math.min(prev + increment, 100);
            });
        }, 50);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                key="loader"
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="fixed inset-0 z-[9999] flex items-center justify-center"
                style={{ background: 'hsl(220, 25%, 4%)' }}
            >
                {/* Purple glow orbs */}
                <div
                    className="absolute rounded-full blur-[120px] opacity-40"
                    style={{
                        width: '500px',
                        height: '500px',
                        top: '15%',
                        left: '25%',
                        background: 'radial-gradient(circle, hsla(265, 80%, 45%, 0.6), transparent 70%)',
                    }}
                />
                <div
                    className="absolute rounded-full blur-[100px] opacity-30"
                    style={{
                        width: '400px',
                        height: '400px',
                        top: '30%',
                        right: '20%',
                        background: 'radial-gradient(circle, hsla(280, 70%, 40%, 0.5), transparent 70%)',
                    }}
                />
                <div
                    className="absolute rounded-full blur-[80px] opacity-25"
                    style={{
                        width: '300px',
                        height: '300px',
                        bottom: '20%',
                        left: '40%',
                        background: 'radial-gradient(circle, hsla(250, 80%, 50%, 0.4), transparent 70%)',
                    }}
                />

                {/* Content */}
                <div className="relative z-10 text-center">
                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-wide"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                        Prakash Ramu
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-sm sm:text-base text-gray-400 mb-8 tracking-widest"
                    >
                        Loading Portfolio...
                    </motion.p>

                    {/* Progress bar container */}
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0.8 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="w-64 sm:w-80 mx-auto"
                    >
                        <div
                            className="h-[3px] rounded-full overflow-hidden"
                            style={{ background: 'hsla(265, 30%, 25%, 0.5)' }}
                        >
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    width: `${progress}%`,
                                    background: 'linear-gradient(90deg, hsl(265, 100%, 65%), hsl(185, 100%, 55%))',
                                    boxShadow: '0 0 12px hsla(265, 100%, 65%, 0.5), 0 0 30px hsla(265, 100%, 65%, 0.2)',
                                    transition: 'width 0.1s ease-out',
                                }}
                            />
                        </div>

                        {/* Percentage */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-3 text-sm font-mono"
                            style={{ color: 'hsl(265, 100%, 70%)' }}
                        >
                            {Math.round(progress)}%
                        </motion.p>
                    </motion.div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
