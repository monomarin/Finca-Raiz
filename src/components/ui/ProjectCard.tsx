"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
    title: string;
    location: string;
    price: string;
    image: string;
    type: "VIS" | "No VIS";
    tags?: string[];
    description?: string;
    slug: string;
}

export const ProjectCard = ({ title, location, price, image, type, tags, description, slug }: ProjectCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-neon transition-all duration-300 border border-gray-100 flex flex-col h-full"
        >
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden shrink-0">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${type === "VIS"
                        ? "bg-brand-secondary text-brand-primary"
                        : "bg-neon-purple text-white"
                        }`}>
                        {type}
                    </span>
                    {tags?.map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-full text-xs font-bold bg-black/50 text-white backdrop-blur-md border border-white/20">
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-4 right-4">
                    <div className="bg-brand-primary/90 text-white px-4 py-2 rounded-xl border border-white/10 backdrop-blur-md">
                        <p className="text-xs text-brand-surface/70 uppercase font-bold">Desde</p>
                        <p className="font-heading font-bold text-lg text-brand-secondary">{price}</p>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 relative flex flex-col grow">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-brand-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-full pointer-events-none" />

                <h3 className="text-xl font-heading font-bold text-brand-primary mb-2 group-hover:text-brand-secondary transition-colors">
                    {title}
                </h3>

                <div className="flex items-center text-brand-text/60 mb-4 text-sm font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 mr-1 text-brand-secondary">
                        <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                    </svg>
                    {location}
                </div>

                {description && (
                    <p className="text-sm text-gray-500 mb-6 line-clamp-3 grow">
                        {description}
                    </p>
                )}

                <div className="w-full h-px bg-gray-100 mb-4 group-hover:bg-brand-secondary/30 transition-colors" />

                <div className="flex justify-between items-center">
                    <Link
                        href={`/proyectos/${slug}`}
                        className="text-sm font-bold text-brand-primary group-hover:text-neon-blue transition-colors flex items-center gap-1 uppercase tracking-wider"
                    >
                        Ver Detalles
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-secondary/30 rounded-2xl transition-all duration-300 pointer-events-none" />
        </motion.div>
    );
};
