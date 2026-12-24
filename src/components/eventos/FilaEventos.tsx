// src/components/eventos/FilaEventos.tsx
// Los eventos con más público, en fila. Las cifras salen de `evento.ts`.

import Image from 'next/image';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { CONEXIPEMA_URL, EVENTO, EVENTOS_ANTERIORES, PONENTES } from '@/lib/evento';

const eventos = [
    {
        nombre: EVENTO.nombre,
        ciudad: 'Cajamarca, 2026',
        asistentes: EVENTO.cifra,
        foto: '/images/negocioslegendarios/escenario-hugo.jpg',
        alt: 'Hugo Herrera en el escenario frente a un coliseo lleno en Negocios Legendarios',
    },
    ...EVENTOS_ANTERIORES,
];

export function FilaEventos() {
    return (
        <>
            <ul className="fila-deslizable lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
                {eventos.map((evento) => (
                    <li key={evento.nombre} className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-3xl bg-panel text-white sm:w-[45%] lg:w-auto">
                        <Image src={evento.foto} alt={evento.alt} fill sizes="(min-width: 1024px) 290px, 78vw" className="object-cover object-[50%_65%]" />
                        <span className="absolute inset-0 bg-gradient-to-t from-black via-black/60 via-45% to-transparent" aria-hidden="true" />
                        <span className="absolute inset-x-0 bottom-0 p-5">
                            <span className="block text-5xl font-extrabold leading-none tracking-tighter">{evento.asistentes}</span>
                            <span className="mt-1 block text-sm font-semibold">asistentes</span>
                            <span className="mt-3 block text-lg font-bold leading-tight">{evento.nombre}</span>
                            <span className="block text-[0.9375rem] text-white/80">{evento.ciudad}</span>
                        </span>
                    </li>
                ))}
            </ul>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-suave">Han estado en mis eventos: {PONENTES.join(', ')}.</p>
            <EnlaceFlecha href={CONEXIPEMA_URL} className="mt-2">
                Ver los eventos de Conexipema
            </EnlaceFlecha>
        </>
    );
}
