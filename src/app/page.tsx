import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Process } from "@/components/sections/Process";
import { Opportunities } from "@/components/sections/Opportunities";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { FinancialCalculadora } from "@/components/sections/FinancialCalculadora";
import { PerfDashboard } from "@/components/sections/PerfDashboard";
import { CundiAI } from "@/components/chat/CundiAI";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <Process />
      <Opportunities />
      <TrustSignals />
      <FinancialCalculadora />
      <PerfDashboard />
      <CundiAI />

      {/* Footer minimalista */}
      <footer className="bg-brand-primary py-24 text-white">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-heading font-bold mb-6">Cundinamarca<span className="text-brand-secondary">Real Estate</span></h3>
            <p className="text-brand-surface/50 max-w-sm mb-8">
              Transformando la industria inmobiliaria en Colombia mediante tecnología y transparencia absoluta.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Plataforma</h4>
            <ul className="space-y-4 text-brand-surface/70">
              <li><a href="#" className="hover:text-brand-secondary transition-colors">Proyectos</a></li>
              <li><a href="#" className="hover:text-brand-secondary transition-colors">Subsidios</a></li>
              <li><a href="#" className="hover:text-brand-secondary transition-colors">Municipios</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-brand-surface/70">
              <li>info@sabana.estate</li>
              <li>+57 321 000 0000</li>
              <li>Bogotá / Chía</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-24 pt-8 border-t border-white/10 text-brand-surface/30 text-xs flex justify-between uppercase tracking-widest font-black">
          <span>© 2026 Cundinamarca Real Estate</span>
          <span>Desarrollado con Arquitectura NexusCore</span>
        </div>
      </footer>
    </main>
  );
}
