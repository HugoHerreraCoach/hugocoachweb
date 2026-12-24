// src/lib/datos-estructurados.ts
// Lo que Google y otros buscadores leen para saber quién es Hugo, qué ofrece y cuánto cuesta.
// Solo repite datos que ya se ven en la web. La nota de Google no va aquí: Google no admite que un negocio publique su propia calificación.

import { SITIO } from '@/lib/metadatos';
import { redes } from '@/lib/navegacion';
import { serviciosEmpresas } from '@/lib/servicios';
import type { Post } from '@/lib/types';

const ID_HUGO = `${SITIO}/#hugo-herrera`;
const ID_NEGOCIO = `${SITIO}/#negocio`;
const PERU = { '@type': 'Country', name: 'Perú' };
const perfiles = redes.filter((red) => red.nombre !== 'WhatsApp').map((red) => red.href);

const hugo = {
    '@type': 'Person',
    '@id': ID_HUGO,
    name: 'Hugo Herrera',
    jobTitle: 'Entrenador de equipos de ventas',
    url: `${SITIO}/mi-historia`,
    image: `${SITIO}/images/blog/hugo-perfil-cuadrado.jpg`,
    sameAs: perfiles,
};

const negocio = {
    '@type': 'Organization',
    '@id': ID_NEGOCIO,
    name: 'Hugo Herrera Coach',
    url: SITIO,
    description: 'Entrenamiento de equipos de ventas para empresas en el Perú.',
    founder: { '@id': ID_HUGO },
    areaServed: PERU,
    sameAs: perfiles,
};

interface DatosServicio {
    nombre: string;
    descripcion: string;
    ruta: string;
    /** En USD. Sin monto, el servicio se cotiza. */
    monto?: number;
}

export function fichaServicio({ nombre, descripcion, ruta, monto }: DatosServicio): object {
    const url = `${SITIO}${ruta}`;
    return {
        '@type': 'Service',
        name: nombre,
        description: descripcion,
        url,
        areaServed: PERU,
        provider: { '@id': ID_NEGOCIO, '@type': 'Organization', name: negocio.name, url: SITIO },
        ...(monto && { offers: { '@type': 'Offer', price: monto, priceCurrency: 'USD', url } }),
    };
}

/** Portada: la persona, el negocio y la web. */
export const fichaInicio: object[] = [
    { '@type': 'WebSite', '@id': `${SITIO}/#web`, name: 'Hugo Herrera', alternateName: 'Hugo Herrera Coach', url: SITIO, inLanguage: 'es-PE', publisher: { '@id': ID_NEGOCIO } },
    hugo,
    negocio,
];

export const fichaServicios: object[] = serviciosEmpresas.map((servicio) =>
    fichaServicio({ nombre: servicio.nombre, descripcion: servicio.resumen, ruta: servicio.detalleHref, monto: servicio.monto }),
);

export const fichaHistoria: object[] = [{ '@type': 'ProfilePage', url: `${SITIO}/mi-historia`, mainEntity: hugo }];

export const fichaArticulo = (post: Post): object => ({
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: `${SITIO}${post.image}`,
    datePublished: post.publishedAt,
    inLanguage: 'es-PE',
    mainEntityOfPage: `${SITIO}/blog/${post.slug}`,
    author: { '@type': 'Person', '@id': ID_HUGO, name: hugo.name, url: hugo.url },
    publisher: { '@type': 'Organization', '@id': ID_NEGOCIO, name: negocio.name, url: SITIO },
});

/** Ruta de la página dentro de la web, por ejemplo Servicios > Coaching 1:1. */
export const migas = (...pasos: [nombre: string, ruta: string][]): object => ({
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITIO}${ruta}` })),
});
