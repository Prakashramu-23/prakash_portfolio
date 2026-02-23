import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader, Linkedin, Github } from 'lucide-react';
import { LeetCodeIcon, HackerRankIcon, InstagramIcon } from '../components/SocialIcon';

// ─────────────────────────────────────────────────────────────
//  EmailJS configuration  (fill these in after setup — see README)
// ─────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID = 'service_fy67l5z';   // e.g. 'service_abc12'
const EMAILJS_TEMPLATE_ID = 'template_piisleo';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY = 'jYvnW7XHAvXx-nvhj';   // e.g. 'pXXXXXXXXXXXXXXXX'

const contactInfo = [
    { icon: Mail, label: 'Email', value: 'prakashramanathan2302@gmail.com', href: 'mailto:prakashramanathan2302@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 7708721147', href: 'tel:+917708721147' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
];

const socials = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/prakash-ramu2302?', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/Prakashramu-23?subject=Github.com/Prakashramu-23', label: 'GitHub' },
    { icon: LeetCodeIcon, href: 'https://leetcode.com/u/silentsoul1254899/', label: 'LeetCode' },
    { icon: HackerRankIcon, href: 'https://www.hackerrank.com/profile/silentsoul459', label: 'HackerRank' },
    { icon: InstagramIcon, href: 'https://www.instagram.com/_prakash__ramanathan__?igsh=aHV0NmxhdTZlODQ=', label: 'Instagram' },
];

export default function Contact() {
    const ref = useRef(null);
    const formRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                formRef.current,
                EMAILJS_PUBLIC_KEY
            );
            setStatus('success');
            setFormState({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (err) {
            console.error('EmailJS error:', err);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" className="py-28 relative" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-6"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        Get In <span className="gradient-text">Touch</span>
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
                    Have a project in mind or just want to say hello? Drop me a message and
                    let's create something amazing together.
                </motion.p>

                <div className="grid lg:grid-cols-2 gap-14">
                    {/* Form */}
                    <motion.form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="mb-6">
                            <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formState.name}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 rounded-xl focus:outline-none transition-all"
                                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                                onFocus={(e) => (e.target.style.borderColor = 'var(--border-hover)')}
                                onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
                                placeholder="Your name"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formState.email}
                                onChange={handleChange}
                                required
                                className="w-full px-5 py-3.5 rounded-xl focus:outline-none transition-all"
                                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                                onFocus={(e) => (e.target.style.borderColor = 'var(--border-hover)')}
                                onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
                                placeholder="your.email@example.com"
                            />
                        </div>
                        <div className="mb-8">
                            <label className="text-sm font-semibold mb-2 block" style={{ color: 'var(--text-primary)' }}>Message</label>
                            <textarea
                                name="message"
                                value={formState.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="w-full px-5 py-3.5 rounded-xl focus:outline-none transition-all resize-none"
                                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                                onFocus={(e) => (e.target.style.borderColor = 'var(--border-hover)')}
                                onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        {/* Status messages */}
                        {status === 'success' && (
                            <motion.p
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-4 text-sm font-semibold text-green-400 flex items-center gap-2"
                            >
                                <CheckCircle size={16} /> Message sent! I'll get back to you soon.
                            </motion.p>
                        )}
                        {status === 'error' && (
                            <motion.p
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-4 text-sm font-semibold text-red-400"
                            >
                                ⚠️ Something went wrong. Please try emailing me directly.
                            </motion.p>
                        )}

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full px-8 py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed"
                            style={{
                                background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))',
                                boxShadow: '0 4px 20px var(--accent-glow)',
                            }}
                        >
                            {status === 'sending' ? (
                                <><Loader size={18} className="animate-spin" /> Sending...</>
                            ) : status === 'success' ? (
                                <><CheckCircle size={20} /> Message Sent!</>
                            ) : (
                                <><Send size={18} /> Send Message</>
                            )}
                        </button>
                    </motion.form>

                    {/* Right side */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Let's Connect</h3>
                        <p className="leading-relaxed mb-8 text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                            I'm always excited to work on new projects and collaborate with
                            amazing people. Whether you have a specific project in mind or just
                            want to explore possibilities, I'd love to hear from you.
                        </p>

                        <div className="space-y-4 mb-10">
                            {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                    className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300 block"
                                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
                                >
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                                        style={{ background: 'hsla(270, 100%, 65%, 0.12)', border: '1px solid hsla(270, 100%, 65%, 0.2)' }}
                                    >
                                        <Icon size={22} style={{ color: 'var(--accent)' }} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</div>
                                        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{value}</div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        <div>
                            <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Follow Me</h4>
                            <div className="flex gap-3 flex-wrap">
                                {socials.map(({ icon: Icon, href, label }, i) => (
                                    <motion.a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                        transition={{ duration: 0.4, delay: 0.7 + i * 0.1, type: 'spring' }}
                                        className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                        style={{
                                            background: 'linear-gradient(135deg, hsla(270, 100%, 55%, 0.2), hsla(290, 100%, 50%, 0.2))',
                                            border: '1px solid hsla(270, 100%, 65%, 0.2)',
                                            color: 'var(--accent)',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))';
                                            e.currentTarget.style.color = '#fff';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'linear-gradient(135deg, hsla(270, 100%, 55%, 0.2), hsla(290, 100%, 50%, 0.2))';
                                            e.currentTarget.style.color = 'var(--accent)';
                                        }}
                                        title={label}
                                    >
                                        <Icon size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
