// src/lib/metadatos.ts
// Título, descripción, dirección oficial y vista previa al compartir de cada página de la web principal.
// Los subdominios tienen sus propios metadatos y no usan este archivo.

import type { Metadata } from 'next';

/** Dirección oficial. El dominio sin "www" redirige aquí. */
export const SITIO = 'https://www.hugoherreracoach.com';

interface DatosPagina {
    /** Ruta oficial, por ejemplo "/servicios". */
    ruta: string;
    titulo: string;
    descripcion: string;
    /** Nombre del archivo en public/images/compartir (se crean con scripts/vistas-previas.mjs). */
    vistaPrevia: string;
}

export function metadatosPagina({ ruta, titulo, descripcion, vistaPrevia }: DatosPagina): Metadata {
    const imagen = { url: `/images/compartir/${vistaPrevia}.jpg`, width: 1200, height: 630, alt: titulo };
    return {
        title: titulo,
        description: descripcion,
        alternates: { canonical: ruta },
        openGraph: { title: titulo, description: descripcion, url: ruta, siteName: 'Hugo Herrera', locale: 'es_PE', type: 'website', images: [imagen] },
        twitter: { card: 'summary_large_image', title: titulo, description: descripcion, images: [imagen.url] },
    };
}

export const metadatosInicio = metadatosPagina({
    ruta: '/',
    titulo: 'Hugo Herrera | Entrenamiento de ventas para empresas en Perú',
    descripcion:
        'Entreno a tu equipo de ventas en tu propia empresa: práctica con llamadas reales, seguimiento de 3 meses y garantía por contrato. En todo el Perú.',
    vistaPrevia: 'inicio',
});
