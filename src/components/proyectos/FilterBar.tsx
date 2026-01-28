"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export const FilterBar = () => {
    const [activeFilter, setActiveFilter] = useState("Todos");

    return (
        <section className="sticky top-20 z-40 py-4 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap items-center justify-between gap-4">

                    {/* Primary Filters - Styled as Tabs */}
                    <div className="flex items-center bg-brand-surface p-1 rounded-xl overflow-hidden">
                        {["Todos", "VIS", "No VIS", "Entrega Inmediata"].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${activeFilter === filter
                                        ? "bg-white text-brand-primary shadow-sm"
                                        : "text-brand-text/50 hover:text-brand-primary hover:bg-white/50"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Secondary Filters - Dropdowns styled as Buttons */}
                    <div className="flex gap-3">
                        <div className="relative group">
                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-brand-primary font-bold text-sm hover:border-brand-secondary hover:text-brand-secondary transition-colors">
                                <span>Municipios</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>
                            {/* Dropdown Content would go here */}
                        </div>

                        <div className="relative group">
                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-brand-primary font-bold text-sm hover:border-brand-secondary hover:text-brand-secondary transition-colors">
                                <span>Precio</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
