"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export const Opportunities = () => {
    const opportunities = [
        {
            id: 1,
            title: "Comuna Centro",
            description: "El núcleo comercial e histórico. Incluye barrios como Centro, Emilio Sierra, Luxemburgo, Olaya y Potosí.",
            tag: "Comercial",
            image: "/images/apartment.png"
        },
        {
            id: 2,
            title: "Comuna Norte",
            description: "Zona residencial tranquila con buena infraestructura. Incluye barrios como Balmoral, El Rosal y El Edén.",
            tag: "Residencial",
            image: "/images/apartment.png"
        },
        {
            id: 3,
            title: "Comuna Oriental",
            description: "Zona de alta valorización y crecimiento, donde se encuentran sectores como El Indio y Santa Anita.",
            tag: "Valorización",
            image: "/images/apartment.png"
        },
        {
            id: 4,
            title: "Zona Rural / Chinauta",
            description: "Famoso por sus condominios de lujo, casas de descanso y clima cálido.",
            tag: "Vacacional",
            image: "/images/apartment.png"
        }
    ];

    return (
        <section className="py-32 bg-brand-surface relative overflow-hidden">
            {/* Dynamic Background Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(38,208,124,0.03),transparent_70%)]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-xl"
                    >
                        <span className="text-brand-secondary font-cosmic font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block underline decoration-brand-primary underline-offset-4">Zonas Estratégicas</span>
                        <h2 className="text-5xl font-cosmic font-black text-brand-primary mb-6">Barrios y <span className="text-gradient-cosmic">Comunas</span></h2>
                        <p className="text-gray-500 text-lg font-medium">Análisis detallado de los sectores con mayor proyección en Fusagasugá.</p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {opportunities.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-[2rem] p-6 shadow-soft hover:shadow-lg transition-all border border-transparent hover:border-brand-secondary/20 group"
                        >
                            <div className="h-40 relative rounded-xl overflow-hidden mb-6">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-brand-primary">
                                    {item.tag}
                                </div>
                            </div>
                            <h3 className="text-xl font-heading font-bold text-brand-primary mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
