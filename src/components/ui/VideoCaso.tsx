'use client';

// src/components/ui/VideoCaso.tsx
// Testimonio en video. Muestra solo la portada; el reproductor de YouTube se carga cuando la persona toca,
// así la página no descarga un reproductor por cada testimonio.

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Play, X } from 'lucide-react';
import { portadaDe, type TestimonioVideo } from '@/lib/testimonios';

interface VideoCasoProps {
    testimonio: TestimonioVideo;
    sizes?: string;
    className?: string;
}

export function VideoCaso({ testimonio, sizes = '(min-width: 1024px) 380px, 80vw', className = '' }: VideoCasoProps) {
    const ventana = useRef<HTMLDialogElement>(null);
    const [viendo, setViendo] = useState(false);

    const abrir = () => {
        setViendo(true);
        ventana.current?.showModal();
    };

    return (
        <>
            <button
                type="button"
                onClick={abrir}
                className={`group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl bg-panel text-left text-white ${className}`}
            >
                <span className={`absolute inset-0 ${testimonio.conFranjas ? 'scale-[1.36]' : ''}`}>
                    <Image
                        src={portadaDe(testimonio)}
                        alt=""
                        fill
                        sizes={sizes}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                </span>
                <span className="absolute inset-0 bg-gradient-to-t from-black via-black/45 via-45% to-transparent" aria-hidden="true" />
                <span className="absolute right-4 top-4 flex h-14 w-14 items-center justify-center rounded-full bg-white text-black transition-colors group-hover:bg-marca group-hover:text-white">
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                    <span className="block text-[1.375rem] font-extrabold leading-[1.12] tracking-tight text-balance">{testimonio.resultado}</span>
                    <span className="mt-3 block text-[0.9375rem] font-bold leading-snug">{testimonio.nombre}</span>
                    <span className="block text-sm leading-snug text-white/80">{testimonio.rol}</span>
                    <span className="sr-only">. Ver video</span>
                </span>
            </button>

            <dialog
                ref={ventana}
                className="ventana-video"
                aria-label={`Testimonio de ${testimonio.nombre}`}
                onClose={() => setViendo(false)}
                onClick={(e) => e.target === e.currentTarget && ventana.current?.close()}
            >
                <div className="mb-3 flex justify-end">
                    <button
                        type="button"
                        onClick={() => ventana.current?.close()}
                        aria-label="Cerrar video"
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black"
                    >
                        <X className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
                <div className={`mx-auto overflow-hidden rounded-2xl bg-black ${testimonio.vertical ? 'aspect-[9/16] max-h-[78dvh]' : 'aspect-video w-full'}`}>
                    {viendo && (
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${testimonio.youtubeVideoId}?autoplay=1&rel=0&playsinline=1`}
                            title={`Testimonio de ${testimonio.nombre}`}
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            className="h-full w-full border-0"
                        />
                    )}
                </div>
                <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-snug text-white">{testimonio.cita}</p>
            </dialog>
        </>
    );
}
