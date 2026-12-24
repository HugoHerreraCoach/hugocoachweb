// src/app/sitemap.ts
// Mapa del sitio para Google (/sitemap.xml). Al publicar un artículo o una guía, aparece solo.
// No incluye la confirmación de las guías ni la propuesta comercial: son páginas que Google no debe mostrar.

import type { MetadataRoute } from 'next';
import { posts } from '@/lib/blog-posts';
import { SITIO } from '@/lib/metadatos';
import { recursos } from '@/lib/recursos';

const paginas = [
    '/',
    '/servicios',
    '/servicios/aceleracion-comercial',
    '/servicios/conferencias',
    '/servicios/coaching',
    '/servicios/desarrollo-software',
    '/casos-de-exito',
    '/mi-historia',
    '/blog',
    '/recursos',
    '/libro-de-reclamaciones',
    '/politica-de-privacidad',
    '/terminos-de-servicio',
];

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        ...paginas.map((ruta) => ({ url: `${SITIO}${ruta}` })),
        ...recursos.map((recurso) => ({ url: `${SITIO}/recursos/${recurso.id}` })),
        ...posts.map((post) => ({ url: `${SITIO}/blog/${post.slug}`, lastModified: post.publishedAt })),
    ];
}
