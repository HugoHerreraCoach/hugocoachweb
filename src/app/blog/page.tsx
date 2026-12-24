// src/app/blog/page.tsx

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FilaArticulo } from '@/components/blog/FilaArticulo';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { posts } from '@/lib/blog-posts';
import { metadatosPagina } from '@/lib/metadatos';

export const metadata: Metadata = metadatosPagina({
    ruta: '/blog',
    titulo: 'Blog de ventas | Hugo Herrera',
    descripcion: 'Guiones, métodos y mentalidad para vender mejor. Artículos cortos de Hugo Herrera para vendedores y dueños de negocio.',
    vistaPrevia: 'blog',
});

export default function BlogPage() {
    const destacado = posts.find((post) => post.featured) ?? posts[0];
    const otros = posts.filter((post) => post !== destacado);

    return (
        <>
            <Seccion className="pb-16 pt-14 lg:pb-28 lg:pt-28">
                <Encabezado como="h1" titulo="Lee 3 minutos. Vende mejor hoy." texto="Guiones y métodos cortos que puedes usar en tu próxima conversación." />
                <Link href={`/blog/${destacado.slug}`} className="group relative isolate mt-10 flex min-h-[27rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-panel lg:mt-16 lg:min-h-[36rem]">
                    <Image
                        src={destacado.image}
                        alt=""
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 1200px, 100vw"
                        className="-z-10 object-cover object-[62%_50%] transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 via-45% to-black/10" aria-hidden="true" />
                    <span className="p-6 lg:p-12">
                        <span className="block text-base font-semibold text-white/85">
                            {destacado.category}, {destacado.readingTime} min
                        </span>
                        <span className="t-sub mt-2 block max-w-3xl lg:text-5xl">{destacado.title}</span>
                    </span>
                </Link>
            </Seccion>
            <Seccion tono="papel">
                <h2 className="sr-only">Más artículos</h2>
                <ul className="border-b-2 border-texto">
                    {otros.map((post) => (
                        <FilaArticulo key={post.slug} post={post} />
                    ))}
                </ul>
                <div className="mt-12 lg:mt-20">
                    <p className="t-sub">¿Prefieres una guía para usar hoy?</p>
                    <EnlaceFlecha href="/recursos" className="mt-2">
                        Ver las guías gratis
                    </EnlaceFlecha>
                </div>
            </Seccion>
        </>
    );
}
