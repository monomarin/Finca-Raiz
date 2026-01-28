"use client";

import { Navbar } from "@/components/layout/Navbar";
import { FilterBar } from "@/components/proyectos/FilterBar";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { CundiAI } from "@/components/chat/CundiAI";
import { motion } from "framer-motion";

// Fusagasugá Projects Data
const PROJECTS = [
    {
        id: 1,
        title: "Hacienda San Pablo",
        location: "Vía Panamericana, Fusagasugá",
        price: "Desde $350.000.000",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa6b0c2?q=80&w=2067&auto=format&fit=crop",
        type: "No VIS" as const,
        tags: ["Club House", "Sport Club"],
        description: "Un macroproyecto exclusivo sobre la Vía Panamericana que incluye los conjuntos Girasoles, Lirios y Orquídeas, integrados a un Sport Club.",
        slug: "hacienda-san-pablo"
    },
    {
        id: 2,
        title: "Capri Reservado",
        location: "Fusagasugá",
        price: "Desde $280.000.000",
        type: "No VIS" as const,
        image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1984&auto=format&fit=crop",
        tags: ["Exclusivo", "Cerca C.C."],
        description: "Considerado uno de los mejores del municipio por su cercanía a centros comerciales y zonas de entretenimiento.",
        slug: "capri-reservado"
    },
    {
        id: 3,
        title: "Villas de la Pampa",
        location: "La Pampa, Fusagasugá",
        price: "Desde $180.000.000",
        type: "VIS" as const,
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?q=80&w=1974&auto=format&fit=crop",
        tags: ["Tranquilidad", "Casas"],
        description: "Un conjunto de casas reconocido por su tranquilidad y orden en las afueras de la ciudad.",
        slug: "villas-pampa"
    },
    {
        id: 4,
        title: "Rincón de Valencia",
        location: "Sabaneta, Fusagasugá",
        price: "Desde $220.000.000",
        type: "No VIS" as const,
        image: "https://images.unsplash.com/photo-1626177708682-1dd2d633215c?q=80&w=2070&auto=format&fit=crop",
        tags: ["Seguridad", "Zonas Sociales"],
        description: "Ubicado en el sector de Sabaneta, destacado por sus zonas sociales y seguridad.",
        slug: "rincon-valencia"
    },
    {
        id: 5,
        title: "Entremontes",
        location: "Cerca C.C. La Querencia",
        price: "Desde $310.000.000",
        type: "No VIS" as const,
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
        tags: ["Moderno", "Torres 12 pisos"],
        description: "Proyecto moderno cerca del Centro Comercial La Querencia con torres de 12 pisos.",
        slug: "entremontes"
    },
    {
        id: 6,
        title: "Parque La Colina",
        location: "Fusagasugá",
        price: "Desde $195.000.000",
        type: "VIS" as const,
        image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=2070&auto=format&fit=crop",
        tags: ["Zonas Verdes", "Ubicación"],
        description: "Opción de apartamentos con zonas verdes y buena ubicación.",
        slug: "parque-alina"
    },
    {
        id: 7,
        title: "Entreverde",
        location: "Fusagasugá",
        price: "Desde $160.000.000",
        type: "VIS" as const,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop",
        tags: ["Familiar", "Colsubsidio"],
        description: "Proyecto impulsado por Colsubsidio enfocado en vivienda familiar.",
        slug: "entreverde"
    }
];

export default function ProyectosPage() {
    return (
        <main className="min-h-screen bg-brand-surface">
            <Navbar />

            {/* Header */}
            <header className="pt-40 pb-16 bg-brand-primary text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-brand-secondary/20 blur-[100px] rounded-full" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-cosmic font-black mb-6 tracking-tight">
                            Directorio de <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-neon-blue">Proyectos</span>
                        </h1>
                        <p className="max-w-2xl text-brand-surface/70 text-lg md:text-xl font-light">
                            Explora la oferta inmobiliaria más completa de <strong>Fusagasugá</strong>. Encuentra tu hogar ideal en los mejores sectores como Chinauta, La Pampa y el Centro.
                        </p>
                    </motion.div>
                </div>
            </header>

            <FilterBar />

            {/* Projects Grid */}
            <section className="py-12 bg-gradient-to-b from-brand-surface to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {PROJECTS.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                {...project}
                            />
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <button className="px-8 py-3 bg-white border border-gray-200 text-brand-primary font-bold rounded-xl hover:border-brand-secondary hover:text-brand-secondary transition-all shadow-sm hover:shadow-md">
                            Cargar más proyectos
                        </button>
                    </div>
                </div>
            </section>

            <CundiAI />
        </main>
    );
}
