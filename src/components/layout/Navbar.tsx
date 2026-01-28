import Link from "next/link";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-brand-primary font-heading text-2xl font-bold tracking-tight">
                                Cundinamarca<span className="text-brand-secondary">Real Estate</span>
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/proyectos" className="text-brand-text hover:text-brand-secondary transition-colors font-medium">
                            Proyectos
                        </Link>
                        <Link href="/subsidios" className="text-brand-text hover:text-brand-secondary transition-colors font-medium">
                            Subsidios
                        </Link>
                        <Link href="/municipios" className="text-brand-text hover:text-brand-secondary transition-colors font-medium">
                            Municipios
                        </Link>
                        <Link href="/referidos" className="text-brand-text hover:text-brand-secondary transition-colors font-medium">
                            Referidos
                        </Link>
                        <Link
                            href="/proyectos"
                            className="bg-brand-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-primary/90 transition-all shadow-soft active:scale-95"
                        >
                            Ver Proyectos
                        </Link>
                    </div>

                    <div className="md:hidden">
                        <button className="text-brand-primary p-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};
