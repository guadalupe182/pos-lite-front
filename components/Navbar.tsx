'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // <-- 1. Importar usePathname
import CashStatusBadge from '@/components/CashStatusBadge';
import OpenCashModal from '@/components/OpenCashModal';
import CloseCashModal from '@/components/CloseCashModal';
import { useCash } from '@/contexts/CashContext';
import { useAuth } from '@/contexts/AuthContext';
import { HasFlag } from "@/components/HasFlag";

export default function Navbar() {
    const pathname = usePathname(); // <-- 2. Obtener la ruta actual
    const [mounted, setMounted] = useState(false);
    const [isOpenModalOpen, setIsOpenModalOpen] = useState(false);
    const [isCloseModalOpen, setIsCloseModalOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { isOpen, refresh } = useCash();
    const { user } = useAuth();

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    // 3. Si estamos en /login o /register, no renderizar el Navbar
    if (pathname === '/login' || pathname === '/register') {
        return null;
    }

    if (!mounted) {
        return (
            <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-md h-16">
                <span className="text-xl font-black text-sky-400">SIPOVAD</span>
            </nav>
        );
    }

    const rawName = (user?.name || user?.username || user?.sub || user?.email || 'Usuario').split('@')[0];
    const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

    const handleCloseCashSuccess = () => {
        setIsCloseModalOpen(false);
        void refresh();
    };

    return (
        <>
            <nav className="bg-slate-900 text-white px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 shadow-md">
                <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-8 gap-y-2 min-w-0">
                    <Link href="/" className="text-xl font-black text-sky-400 tracking-tight">
                        SIPOVAD
                    </Link>
                    <button
                        type="button"
                        aria-label="Abrir menú"
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="sm:hidden text-2xl leading-none px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        {isMenuOpen ? '✕' : '☰'}
                    </button>
                    <div className={`${isMenuOpen ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row flex-wrap gap-x-3 sm:gap-x-4 gap-y-2 sm:gap-y-1 text-sm font-semibold w-full sm:w-auto order-last sm:order-none pt-2 sm:pt-0`}>
                        <Link href="/sales" onClick={() => setIsMenuOpen(false)} className="hover:text-sky-300 transition-colors whitespace-nowrap">
                            Punto de Venta
                        </Link>
                        <Link href="/products" onClick={() => setIsMenuOpen(false)} className="hover:text-sky-300 transition-colors whitespace-nowrap">
                            Productos
                        </Link>
                        <Link href="/license" onClick={() => setIsMenuOpen(false)} className="hover:text-sky-300 transition-colors whitespace-nowrap">
                            Mi Licencia
                        </Link>

                        <HasFlag name={"MULTI_CASH"}>
                            <Link href="/cash/multi-turn" onClick={() => setIsMenuOpen(false)} className="hover:text-sky-300 transition-colors whitespace-nowrap">
                                Turnos
                            </Link>
                        </HasFlag>

                        <HasFlag name={"LOYALTY"}>
                            <Link href="/loyalty" onClick={() => setIsMenuOpen(false)} className="hover:text-sky-300 transition-colors whitespace-nowrap">
                                Puntos
                            </Link>
                        </HasFlag>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                    {user && (
                        <span className="inline-block text-xs font-medium text-slate-300 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 whitespace-nowrap">
                            👤 {displayName}
                        </span>
                    )}

                    <CashStatusBadge isOpen={isOpen} />

                    {isOpen ? (
                        <button
                            onClick={() => setIsCloseModalOpen(true)}
                            className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                        >
                            Cerrar Caja
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsOpenModalOpen(true)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                        >
                            Abrir Caja
                        </button>
                    )}
                </div>
            </nav>

            <OpenCashModal
                isOpen={isOpenModalOpen}
                onClose={() => setIsOpenModalOpen(false)}
                onSuccess={() => setIsOpenModalOpen(false)}
            />

            <CloseCashModal
                isOpen={isCloseModalOpen}
                onClose={() => setIsCloseModalOpen(false)}
                onSuccess={handleCloseCashSuccess}
            />
        </>
    );
}