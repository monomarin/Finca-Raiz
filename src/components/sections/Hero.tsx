"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export const Hero = () => {
    return (
        <section className="relative h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-brand-primary">
            {/* Cosmic Background Effects */}
            <div className="absolute inset-0 z-0 opacity-40">
                <Image
                    src="/images/hero-fusa.jpg"
                    alt="Fusagasugá Cundinamarca"
                    fill
                    className="object-cover scale-105 animate-subtle-zoom"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/20 via-brand-primary/80 to-brand-primary" />
                {/* Neon Orbs */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-purple/20 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-brand-secondary/10 rounded-full blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-4 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl text-center mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="mb-8 text-white relative z-20 flex flex-col items-center"
                    >
                        {/* Decorative line above */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100px" }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="h-1 bg-brand-secondary mx-auto mb-6 rounded-full shadow-[0_0_10px_rgba(38,208,124,0.6)]"
                        />

                        <h1 className="flex flex-col items-center justify-center text-center">
                            <span className="sr-only">Fusagasugá: Patrimonio que florece</span>

                            {/* Main Word: FUSAGASUGÁ */}
                            <motion.span
                                className="text-6xl md:text-9xl font-cosmic font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-brand-surface to-brand-surface/80 drop-shadow-sm block"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                            >
                                FUSAGASUGÁ
                            </motion.span>

                            {/* Slogan */}
                            <motion.span
                                className="mt-4 text-2xl md:text-4xl font-heading font-light tracking-wide flex flex-col md:flex-row items-center gap-2 md:gap-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6, duration: 1 }}
                            >
                                <span className="text-white/90">Patrimonio que</span>
                                <span className="relative px-4 py-1">
                                    <motion.div
                                        className="absolute inset-0 bg-brand-secondary/10 -skew-x-12 rounded-sm"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ delay: 0.8, duration: 0.5 }}
                                    />
                                    <span className="relative font-bold text-brand-secondary drop-shadow-[0_0_8px_rgba(38,208,124,0.4)]">
                                        FLORECE
                                    </span>
                                </span>
                            </motion.span>

                            <motion.span
                                className="mt-2 text-sm md:text-lg font-heading text-brand-surface/60 uppercase tracking-[0.3em]"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1, duration: 1 }}
                            >
                                en cada inversión
                            </motion.span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-xl md:text-2xl text-brand-surface/70 mb-12 max-w-2xl mx-auto font-light tracking-wide px-4"
                    >
                        Plataforma inmobiliaria con <span className="text-neon-blue font-bold">inteligencia predictiva</span> y respaldo legal absoluto.
                    </motion.p>

                    {/* Search Bar - Cosmic Style */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="relative group p-[2px] rounded-3xl bg-gradient-to-r from-brand-secondary/30 via-neon-purple/50 to-neon-blue/30 backdrop-blur-3xl shadow-neon max-w-2xl mx-auto overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary/0 via-white/10 to-brand-secondary/0 group-hover:translate-x-full duration-1000 transition-transform" />
                        <div className="bg-brand-primary/95 p-2 rounded-3xl flex flex-col md:flex-row gap-2 relative z-10 border border-white/5">
                            <div className="flex-1 flex items-center px-5 py-4">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-secondary mr-3 drop-shadow-[0_0_5px_rgba(38,208,124,0.5)]">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Explora Chía, Cajicá, Zipaquirá..."
                                    className="w-full bg-transparent text-white outline-none text-lg font-medium placeholder:text-gray-500"
                                />
                            </div>
                            <button className="bg-gradient-to-br from-brand-secondary to-neon-blue text-brand-primary px-10 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-lg group">
                                Explorar Ofertas
                                <motion.div
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ repeat: Infinity, duration: 1.5 }}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                    </svg>
                                </motion.div>
                            </button>
                        </div>
                    </motion.div>

                    <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-xs font-bold text-brand-surface/40 uppercase tracking-[0.2em]">
                        <span className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-brand-secondary shadow-[0_0_8px_#26D07C]" />
                            Validación Fiduciaria
                        </span>
                        <span className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-neon-purple shadow-[0_0_8px_#8A2BE2]" />
                            NexusCore Architecture
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* Hero Bottom Shadow */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
        </section >
    );
};
