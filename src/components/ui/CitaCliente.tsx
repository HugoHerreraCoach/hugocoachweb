// src/components/ui/CitaCliente.tsx
// Testimonio escrito: la frase manda; nombre, cargo y foto la respaldan.

import Image from 'next/image';

export interface Cita {
    texto: string;
    nombre: string;
    rol: string;
    foto: string;
}

export function CitaCliente({ cita, className = '' }: { cita: Cita; className?: string }) {
    return (
        <figure className={`flex h-full flex-col justify-between rounded-3xl bg-panel p-6 ring-1 ring-inset ring-linea lg:p-9 ${className}`}>
            <blockquote className="text-lg font-semibold leading-snug tracking-tight text-pretty lg:text-2xl lg:leading-snug">«{cita.texto}»</blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5 lg:mt-10">
                <Image src={cita.foto} alt="" width={112} height={112} className="h-14 w-14 shrink-0 rounded-full object-cover" />
                <span>
                    <span className="block font-bold leading-tight">{cita.nombre}</span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-tight text-suave">{cita.rol}</span>
                </span>
            </figcaption>
        </figure>
    );
}
