export const SocialProof = () => {
    return (
        <section className="py-12 bg-brand-surface border-y border-gray-100">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all">
                    <div className="flex flex-col items-center">
                        <span className="text-3xl font-heading font-bold text-brand-primary">12k+</span>
                        <span className="text-sm font-medium text-gray-500">Familias Felices</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-3xl font-heading font-bold text-brand-primary">$150M</span>
                        <span className="text-sm font-medium text-gray-500">En Transacciones</span>
                    </div>
                    {/* Logo Placeholders */}
                    <div className="text-xl font-bold text-gray-400">FIDUCIDARIA COLOMBIA</div>
                    <div className="text-xl font-bold text-gray-400">SABANA BANK</div>
                    <div className="text-xl font-bold text-gray-400">AMARILO BACKED</div>
                </div>
            </div>
        </section>
    );
};
