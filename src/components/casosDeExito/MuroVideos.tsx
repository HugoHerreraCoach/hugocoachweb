'use client';

// src/components/casosDeExito/MuroVideos.tsx
// Testimonios en video, filtrados por quién habla: un gerente quiere oír a otro gerente.

import { useState } from 'react';
import { Pestanas } from '@/components/ui/Pestanas';
import { VideoCaso } from '@/components/ui/VideoCaso';
import { testimoniosData, type GrupoTestimonio } from '@/lib/testimonios';

const opciones = [
    { id: 'empresas', etiqueta: 'Empresas' },
    { id: 'lideres', etiqueta: 'Líderes' },
    { id: 'vendedores', etiqueta: 'Equipos' },
] as const satisfies readonly { id: GrupoTestimonio; etiqueta: string }[];

export function MuroVideos() {
    const [grupo, setGrupo] = useState<GrupoTestimonio>('empresas');
    const videos = testimoniosData.filter((testimonio) => testimonio.grupo === grupo);

    return (
        <Pestanas opciones={opciones} activa={grupo} onCambio={setGrupo} nombre="Quién habla" className="[&>[role=tablist]]:lg:max-w-xl">
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
                {videos.map((testimonio) => (
                    <li key={testimonio.youtubeVideoId}>
                        <VideoCaso testimonio={testimonio} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="max-sm:aspect-[5/4]" />
                    </li>
                ))}
            </ul>
        </Pestanas>
    );
}
