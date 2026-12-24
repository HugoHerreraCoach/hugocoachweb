// src/components/ui/DatosEstructurados.tsx
// Ficha invisible que leen los buscadores (schema.org). El contenido sale de src/lib/datos-estructurados.ts.

export function DatosEstructurados({ datos }: { datos: object[] }) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': datos }).replace(/</g, '\\u003c');
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
