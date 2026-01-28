"use client";

import { motion } from "framer-motion";

export const PerfDashboard = () => {
    return (
        <section className="py-32 bg-deep-space text-white overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/50 to-transparent" />

            {/* Background Grid Particle Effect Placeholder */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center mb-24"
                >
                    <span className="text-brand-secondary font-cosmic font-bold uppercase tracking-[0.5em] text-[10px]">Arquitectura NexusCore</span>
                    <h2 className="text-5xl font-cosmic font-bold mt-6 tracking-tighter">Performance <span className="text-gradient-cosmic">Total</span></h2>
                </motion.div>

                <div className="grid md:grid-cols-4 gap-8">
                    {[
                        { label: "Lighthouse Score", value: "99", unit: "/100", gradient: "from-brand-secondary to-neon-blue" },
                        { label: "Valorización Anual", value: "8.4", unit: "%", gradient: "from-neon-blue to-neon-purple" },
                        { label: "Tiempo de Carga", value: "0.8", unit: "s", gradient: "from-neon-purple to-pink-500" },
                        { label: "Retorno Inversión", value: "12", unit: "meses", gradient: "from-brand-secondary to-green-400" }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 rounded-[2.5rem] border border-white/5 bg-white/5 backdrop-blur-3xl relative group overflow-hidden"
                        >
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[2px] z-0" style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }} />

                            <div className="relative z-10">
                                <span className="text-[10px] font-black text-brand-surface/30 uppercase tracking-[0.3em] font-cosmic">{stat.label}</span>
                                <div className={`text-6xl font-cosmic font-black mt-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-br ${stat.gradient}`}>
                                    {stat.value}<span className="text-xl opacity-30 ml-2">{stat.unit}</span>
                                </div>
                            </div>

                            {/* Holographic lines */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent blur-2xl rounded-full" />
                        </motion.div>
                    ))}
                </div>

                {/* Technical Artifact */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-32 p-1 bg-gradient-to-r from-white/10 via-brand-secondary/20 to-white/10 rounded-[4rem]"
                >
                    <div className="bg-deep-space rounded-[3.9rem] p-16 md:flex items-center gap-20">
                        <div className="flex-1">
                            <h3 className="text-3xl font-cosmic font-bold mb-8 uppercase tracking-widest">Compilación <span className="text-neon-blue">Zero Latency</span></h3>
                            <p className="text-gray-400 leading-relaxed mb-12 text-lg font-light">
                                Utilizamos <strong className="text-white">Next.js 16</strong> con <strong className="text-brand-secondary">Turbopack</strong> para que cada segundo de tu búsqueda sea tan rápido como un impulso de luz.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {['RSC', 'Zustand', 'Framer', 'ES14'].map(tag => (
                                    <span key={tag} className="px-6 py-3 bg-white/5 rounded-2xl text-[10px] font-cosmic font-black tracking-widest text-brand-secondary border border-white/5">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            className="hidden lg:flex w-72 h-72 border-[10px] border-white/5 rounded-full items-center justify-center relative shadow-[0_0_100px_rgba(138,43,226,0.1)]"
                        >
                            <div className="absolute inset-0 border-t-2 border-brand-secondary rounded-full blur-[2px]" />
                            <div className="text-center font-cosmic">
                                <div className="text-5xl font-black text-brand-secondary">99</div>
                                <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Perf Index</div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
