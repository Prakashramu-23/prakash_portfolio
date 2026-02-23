import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Arsenal from './sections/Arsenal';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Learning from './sections/Learning';
import Certificates from './sections/Certificates';
import Footer from './sections/Footer';
import ChatWidget from './components/ChatWidget';

export default function App() {
    const [loading, setLoading] = useState(true);

    return (
        <>
            <AnimatePresence>
                {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
            </AnimatePresence>

            {!loading && (
                <div className="relative min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
                    <ParticlesBackground />
                    <Navbar />
                    <main>
                        <Hero />
                        <About />
                        <Arsenal />
                        <Skills />
                        <Experience />
                        <Projects />
                        <Learning />
                        <Certificates />
                        <Contact />
                    </main>
                    <Footer />
                    <ChatWidget />
                </div>
            )}
        </>
    );
}
