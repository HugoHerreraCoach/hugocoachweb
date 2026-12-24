'use client';

// src/components/ui/BarraLlamada.tsx
// Barra fija solo en móvil: la llamada gratis al alcance del pulgar.
// Aparece al pasar la primera pantalla y se esconde cuando ya hay otro botón de llamada a la vista, o el pie de página.

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { LLAMADA_GRATIS_URL, WHATSAPP_URL } from '@/lib/servicios';

export default function BarraLlamada() {
    const [bajo, setBajo] = useState(false);
    const [hayBoton, setHayBoton] = useState(true);

    useEffect(() => {
        const alDesplazar = () => setBajo(window.scrollY > 500);
        alDesplazar();
        window.addEventListener('scroll', alDesplazar, { passive: true });

        const visibles = new Set<Element>();
        const observador = new IntersectionObserver((entradas) => {
            for (const entrada of entradas) {
                if (entrada.isIntersecting) visibles.add(entrada.target);
                else visibles.delete(entrada.target);
            }
            setHayBoton(visibles.size > 0);
        });
        document.querySelectorAll('[data-cta-llamada], footer').forEach((elemento) => observador.observe(elemento));

        return () => {
            window.removeEventListener('scroll', alDesplazar);
            observador.disconnect();
        };
    }, []);

    const visible = bajo && !hayBoton;

    return (
        <div
            data-tono="negro"
            inert={!visible}
            className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden ${
                visible ? 'translate-y-0' : 'translate-y-full'
            }`}
        >
            <div className="flex items-center gap-2.5">
                <Link
                    href={LLAMADA_GRATIS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-14 flex-1 flex-col items-center justify-center rounded-full bg-marca px-4 text-white transition-transform active:scale-[0.98]"
                >
                    <span className="text-base font-bold leading-tight tracking-tight">Agendar llamada gratis</span>
                    <span className="text-[0.8125rem] font-medium leading-tight">20 min con un asesor de mi equipo</span>
                </Link>
                <Link
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Escríbeme por WhatsApp"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-linea text-white transition-transform active:scale-[0.98]"
                >
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                </Link>
            </div>
        </div>
    );
}
