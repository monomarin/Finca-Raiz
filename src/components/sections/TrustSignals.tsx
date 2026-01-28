import Image from "next/image";

export const TrustSignals = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-brand-secondary font-bold uppercase tracking-wider text-sm">Seguridad Jurídica</span>
                        <h2 className="text-4xl font-heading text-brand-primary mt-4 mb-8">
                            Inversión Protegida con <span className="italic">Verificación 360°</span>
                        </h2>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-primary">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary mb-1">Uso de Suelo Verificado</h4>
                                    <p className="text-sm text-gray-500">Confirmamos la legalidad urbanística y licencias de cada proyecto ante curaduría.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-primary">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12h-15a2.25 2.25 0 0 1-2.25-2.25V9m19.5 0V18.75a2.25 2.25 0 0 1-2.25 2.25" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary mb-1">Manejo de Fiducias</h4>
                                    <p className="text-sm text-gray-500">Administración transparente de recursos por fiducias líderes en Colombia.</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-primary">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-brand-primary mb-1">Subsidios Garantizados</h4>
                                    <p className="text-sm text-gray-500">Proyectos aptos para subsidios Mi Casa Ya y Cajas de Compensación.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-brand-secondary/10 rounded-[3rem] blur-2xl z-0" />
                        <div className="bg-brand-primary rounded-[2.5rem] p-12 text-white relative z-10 overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                                <Image src="/images/trust.png" alt="Trust Symbol" width={200} height={200} />
                            </div>

                            <div className="relative z-20">
                                <div className="w-20 h-20 bg-brand-secondary rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-brand-secondary/20">
                                    <Image src="/images/trust.png" alt="Trust Icon" width={60} height={60} />
                                </div>
                                <h3 className="text-3xl font-heading mb-6">Sello de Seguridad Sabana</h3>
                                <p className="text-brand-surface/70 mb-8 leading-relaxed">
                                    Solo los proyectos que superan nuestra auditoría legal y financiera reciben nuestro sello de recomendación técnica.
                                </p>
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-primary bg-gray-200 overflow-hidden">
                                            <div className="w-full h-full bg-brand-surface" />
                                        </div>
                                    ))}
                                    <div className="pl-6 pt-2 text-xs font-bold text-brand-secondary uppercase tracking-widest">
                                        Auditado por expertos
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
