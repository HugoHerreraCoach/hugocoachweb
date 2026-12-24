// src/app/robots.ts
// Todo se puede leer. Solo le dice a Google dónde está el mapa del sitio.

import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/metadatos';

export default function robots(): MetadataRoute.Robots {
    return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITIO}/sitemap.xml` };
}
