import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'bot', text: "Hi! I'm AI assistant. How can I help you today?" },
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setMessages((prev) => [...prev, { from: 'user', text: input }]);
        setInput('');

        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                {
                    from: 'bot',
                    text: "Thanks for your message! Prakash will get back to you shortly. You can also reach out via the Contact section above.",
                },
            ]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="absolute bottom-16 right-0 w-80 rounded-2xl overflow-hidden flex flex-col"
                        style={{
                            background: 'var(--bg-card-solid)',
                            border: '1px solid var(--border-subtle)',
                            boxShadow: '0 16px 48px hsla(270, 100%, 30%, 0.25)',
                            height: '400px',
                        }}
                    >
                        <div
                            className="flex items-center justify-between px-5 py-4 shrink-0"
                            style={{
                                background: 'linear-gradient(135deg, hsla(270, 100%, 55%, 0.15), hsla(290, 100%, 50%, 0.1))',
                                borderBottom: '1px solid var(--border-subtle)',
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-9 h-9 rounded-full flex items-center justify-center"
                                    style={{ background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))' }}
                                >
                                    <MessageCircle size={18} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>AI Assistant</div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-green-400" />
                                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Online</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1 transition-colors" style={{ color: 'var(--text-muted)' }}>
                                <X size={18} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                            {messages.map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className="max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                                        style={
                                            msg.from === 'user'
                                                ? { background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))', color: '#fff', borderBottomRightRadius: '4px' }
                                                : { background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', borderBottomLeftRadius: '4px' }
                                        }
                                    >
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <form onSubmit={handleSend} className="px-4 py-3 flex items-center gap-2 shrink-0" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-4 py-2.5 rounded-full text-sm focus:outline-none"
                                style={{ background: 'var(--bg-input)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                                onFocus={(e) => (e.target.style.borderColor = 'var(--border-hover)')}
                                onBlur={(e) => (e.target.style.borderColor = 'var(--border-subtle)')}
                            />
                            <button type="submit" className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-white transition-all hover:scale-110" style={{ background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))' }}>
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg transition-all"
                style={{ background: 'linear-gradient(135deg, hsl(270, 100%, 55%), hsl(290, 100%, 50%))', boxShadow: '0 4px 20px hsla(270, 100%, 55%, 0.4)' }}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="close" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }} transition={{ duration: 0.2 }}>
                            <X size={24} />
                        </motion.div>
                    ) : (
                        <motion.div key="open" initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: -90 }} transition={{ duration: 0.2 }}>
                            <MessageCircle size={24} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}
