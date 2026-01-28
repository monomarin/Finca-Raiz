"use client";

import { motion } from "framer-motion";

export const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Explora",
      description: "Navega entre más de 50 proyectos verificados en toda Cundinamarca."
    },
    {
      number: "02",
      title: "Conecta",
      description: "Resuelve tus dudas con CundiAI y agenda una cita con asesores expertos."
    },
    {
      number: "03",
      title: "Decide",
      description: "Compara planes de pago, aplica a subsidios y asegura tu patrimonio."
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-cosmic font-black mb-6 text-brand-primary">
            Cunidnamarca <span className="text-gradient-cosmic">Empodera</span> tu Futuro
          </h2>
          <p className="text-gray-400 mb-20 max-w-2xl mx-auto text-lg font-medium">
            Tres pasos cuánticos para transformar tu ahorro en un patrimonio sólido.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 rounded-[2.5rem] bg-brand-surface border border-gray-100 hover:border-brand-secondary transition-all hover:shadow-neon"
            >
              <span className="text-9xl font-cosmic font-black text-brand-secondary/5 absolute top-0 left-0 group-hover:text-brand-secondary/10 transition-colors select-none">
                {step.number}
              </span>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-soft group-hover:bg-brand-secondary group-hover:text-white transition-all text-brand-primary">
                  <span className="font-cosmic font-bold text-xl">{step.number}</span>
                </div>
                <h3 className="text-2xl font-cosmic font-bold mb-6 text-brand-primary uppercase tracking-tighter">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{step.description}</p>
              </div>
              
              {/* Progress Line Connector */}
              {idx < 2 && (
                <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[2px] bg-gradient-to-r from-brand-secondary/50 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
