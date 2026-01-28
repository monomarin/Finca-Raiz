"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Sparkles } from "lucide-react";

export const CundiAI = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "¡Hola! Soy CundiAI 2.0 ✨ Tu guía experta hacia tu próximo hogar en Cundinamarca. ¿En qué puedo asesorarte hoy?" }
    ]);

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: 50, scale: 0.9, filter: "blur(10px)" }}
                        className="absolute bottom-24 right-0 w-[420px] h-[650px] bg-deep-space/95 border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden backdrop-blur-2xl"
                    >
                        {/* Header Holográfico */}
                        <div className="relative p-8 bg-gradient-to-br from-brand-secondary/10 via-neon-purple/5 to-transparent border-b border-white/5">
                            <div className="absolute top-0 right-0 p-4 opacity-10 blur-sm pointer-events-none">
                                <Image src="/images/trust.png" alt="Trust" width={100} height={100} />
                            </div>

                            <div className="flex items-center gap-5 relative z-10">
                                <div className="relative">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="absolute -inset-2 bg-gradient-to-tr from-brand-secondary via-neon-blue to-neon-purple rounded-2xl opacity-30 blur-md"
                                    />
                                    <div className="w-16 h-16 bg-deep-space rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
                                        <Image src="/images/cundi-ai-v2.png" alt="CundiAI" fill className="object-cover scale-110" />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-brand-secondary rounded-full border-4 border-deep-space animate-pulse shadow-[0_0_10px_#26D07C]" />
                                </div>

                                <div>
                                    <h3 className="font-cosmic font-black tracking-widest text-lg text-white uppercase">CundiAI <span className="text-[10px] bg-brand-secondary text-brand-primary px-2 rounded-full align-middle ml-1">v2.0</span></h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Sparkles className="w-3 h-3 text-brand-secondary" />
                                        <span className="text-[10px] text-brand-surface/50 font-black uppercase tracking-[0.2em]">Asistente Predictivo</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="ml-auto p-2 text-white/30 hover:text-white transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Chat Body */}
                        <div className="flex-1 p-8 overflow-y-auto space-y-6 custom-scrollbar">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={idx}
                                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] p-5 rounded-3xl text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-gradient-to-br from-brand-secondary to-neon-blue text-brand-primary font-bold shadow-neon'
                                            : 'bg-white/5 text-brand-surface/80 border border-white/5 backdrop-blur-sm'
                                        }`}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Input Section */}
                        <div className="p-6 bg-white/5 border-t border-white/5">
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="¿Es mejor invertir en Chía o Cajicá?"
                                    className="w-full bg-deep-space/50 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder:text-white/20 outline-none focus:border-brand-secondary/50 focus:ring-4 ring-brand-secondary/5 transition-all"
                                />
                                <button className="absolute right-2 top-2 bg-brand-secondary text-brand-primary p-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-[9px] text-center mt-4 text-white/20 uppercase tracking-widest font-black">
                                NexusCore AI Engine • 2026
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Button Cósmico */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-20 h-20 bg-deep-space rounded-[2rem] flex items-center justify-center shadow-[0_0_30px_rgba(38,208,124,0.3)] border border-white/10 overflow-hidden"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-4 bg-gradient-to-tr from-brand-secondary/20 via-neon-purple/30 to-neon-blue/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                />

                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                        >
                            <X className="w-8 h-8 text-white relative z-10" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="bot"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 1.5, opacity: 0 }}
                            className="relative z-10 w-12 h-12"
                        >
                            <Image src="/images/cundi-ai-v2.png" alt="Open CundiAI" fill className="object-contain" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Breathing Ring */}
                <div className="absolute inset-0 border-2 border-brand-secondary/20 rounded-[2rem] animate-pulse" />
            </motion.button>
        </div>
    );
};
