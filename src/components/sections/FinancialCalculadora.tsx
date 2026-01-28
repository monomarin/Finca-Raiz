"use client";

import { useState } from "react";

export const FinancialCalculadora = () => {
    const [price, setPrice] = useState(250000000);

    const cuotaInicial = price * 0.3;
    const saldoFinanciar = price - cuotaInicial;
    const cuotaMensualEstimada = (saldoFinanciar * 0.012) / (1 - Math.pow(1 + 0.012, -240));

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="bg-brand-surface rounded-[3rem] p-12 md:p-20">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-heading text-brand-primary mb-8 text-center">Calculadora de <span className="text-brand-secondary">Prosperidad</span></h2>

                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div>
                                    <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Valor del Inmueble (COP)</label>
                                    <input
                                        type="range"
                                        min="150000000"
                                        max="1000000000"
                                        step="10000000"
                                        value={price}
                                        onChange={(e) => setPrice(Number(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
                                    />
                                    <div className="mt-4 text-3xl font-black text-brand-primary">
                                        ${price.toLocaleString('es-CO')}
                                    </div>
                                </div>

                                <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                    <p className="text-sm text-gray-500 italic">
                                        "Estos valores son aproximados. Todo depende de la propiedad y plan de pagos que elijas."
                                    </p>
                                </div>
                            </div>

                            <div className="bg-brand-primary p-10 rounded-[2.5rem] text-white space-y-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-full -mr-16 -mt-16 blur-3xl" />

                                <div>
                                    <span className="text-xs font-bold text-brand-secondary uppercase tracking-[0.2em]">Cuota Inicial (30%)</span>
                                    <div className="text-3xl font-heading font-bold mt-2">${cuotaInicial.toLocaleString('es-CO')}</div>
                                </div>

                                <div className="h-px bg-white/10" />

                                <div>
                                    <span className="text-xs font-bold text-brand-secondary uppercase tracking-[0.2em]">Cuota Mensual (20 años)</span>
                                    <div className="text-4xl font-heading font-bold mt-2 text-brand-secondary">${Math.round(cuotaMensualEstimada).toLocaleString('es-CO')}</div>
                                </div>

                                <button className="w-full bg-brand-secondary text-brand-primary py-4 rounded-xl font-black hover:bg-white transition-colors">
                                    Solicitar Pre-aprobación
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
