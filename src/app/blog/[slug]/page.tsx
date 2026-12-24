// src/app/blog/[slug]/page.tsx

import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Compartir } from '@/components/blog/Compartir';
import { FilaArticulo } from '@/components/blog/FilaArticulo';
import { CustomBlockquote } from '@/components/blog/mdx/CustomBlockquote';
import { CustomImage } from '@/components/blog/mdx/CustomImage';
import { InfoBox } from '@/components/blog/mdx/InfoBox';
import { CtaButton, EnlaceFlecha } from '@/components/ui/CtaButton';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { ListaIncluye } from '@/components/ui/ListaIncluye';
import { Seccion } from '@/components/ui/Seccion';
import { posts } from '@/lib/blog-posts';
import { fichaArticulo, migas } from '@/lib/datos-estructurados';
import { SITIO } from '@/lib/metadatos';

interface PostPageProps {
    params: Promise<{ slug: string }>;
}

function leerArticulo(slug: string): string | null {
    try {
        return matter(fs.readFileSync(path.join(process.cwd(), 'src/content/blog', `${slug}.mdx`), 'utf8')).content;
    } catch {
        console.error(`Error: No se pudo encontrar o leer el archivo MDX para el slug: ${slug}`);
        return null;
    }
}

/** La fecha viene sin hora: se lee en UTC para que en Perú no aparezca el día anterior. */
const fechaLarga = (fecha: string) => new Date(fecha).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const componentes = {
    // El título de la página ya es el h1; el del artículo baja un nivel.
    h1: (props: ComponentProps<'h2'>) => <h2 {...props} />,
    img: CustomImage,
    blockquote: CustomBlockquote,
    CustomImage,
    CustomBlockquote,
    InfoBox,
};

export function generateStaticParams() {
    return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = posts.find((p) => p.slug === slug);
    if (!post) return {};
    const ruta = `/blog/${post.slug}`;
    return {
        title: `${post.title} | Hugo Herrera`,
        description: post.description,
        alternates: { canonical: ruta },
        openGraph: { title: post.title, description: post.description, url: ruta, siteName: 'Hugo Herrera', locale: 'es_PE', type: 'article', publishedTime: post.publishedAt, images: [post.image] },
        twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [post.image] },
    };
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = posts.find((p) => p.slug === slug);
    const contenido = leerArticulo(slug);
    if (!post || !contenido) notFound();

    return (
        <>
            <DatosEstructurados datos={[fichaArticulo(post), migas(['Blog', '/blog'], [post.title, `/blog/${post.slug}`])]} />
            <div className="hilo pointer-events-none fixed inset-x-0 top-16 z-40 h-1 origin-left scale-x-0 bg-marca lg:top-[72px]" aria-hidden="true" />

            <article>
                <header data-tono="negro" className="bg-fondo pt-12 text-texto lg:pt-24">
                    <div className="contenido">
                        <p className="text-base font-bold text-acento lg:text-lg">{post.category}</p>
                        <h1 className="mt-3 max-w-5xl text-[clamp(2.125rem,9.2vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-balance">{post.title}</h1>
                        <p className="mt-5 text-base text-suave lg:text-lg">
                            {fechaLarga(post.publishedAt)}, {post.readingTime} min de lectura
                        </p>
                    </div>
                    <div className="relative mx-auto mt-9 aspect-[4/3] max-w-[75rem] overflow-hidden sm:aspect-[16/8] lg:mt-14 lg:rounded-t-[2.5rem]">
                        <Image src={post.image} alt="" fill priority fetchPriority="high" sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" />
                    </div>
                </header>

                <Seccion tono="papel" className="pb-16 pt-12 lg:pb-28 lg:pt-20">
                    <div className="mx-auto max-w-[45rem]">
                        <div className="mb-12 lg:mb-16">
                            <h2 className="text-lg font-bold">Lo que te llevas</h2>
                            <ListaIncluye puntos={post.highlights} className="mt-4" />
                        </div>
                        <div className="lectura">
                            <MDXRemote source={contenido} components={componentes} />
                        </div>

                        <div className="mt-14 border-t border-linea pt-8">
                            <h2 className="mb-4 text-lg font-bold">¿A quién le serviría leer esto?</h2>
                            <Compartir titulo={post.title} url={`${SITIO}/blog/${post.slug}`} />
                        </div>

                        <div className="mt-10 flex items-center gap-5 border-t border-linea pt-8">
                            <Image src="/images/blog/hugo-perfil-cuadrado.jpg" alt="Hugo Herrera" width={96} height={96} className="h-20 w-20 shrink-0 rounded-full object-cover" />
                            <div>
                                <p className="text-lg font-bold leading-tight">Hugo Herrera</p>
                                <p className="mt-1 text-base leading-snug text-suave">Entreno equipos de ventas en todo el Perú.</p>
                                <EnlaceFlecha href="/mi-historia">Leer mi historia</EnlaceFlecha>
                            </div>
                        </div>
                    </div>
                </Seccion>
            </article>

            <Seccion tono="azul" className="py-16 lg:py-28">
                <p className="t-guia text-suave">Ahora ponlo en práctica</p>
                <h2 className="t-titulo mt-2 max-w-3xl">{post.leadMagnet.title}</h2>
                <CtaButton href={post.leadMagnet.link} variant="inverse" className="mt-8 w-full sm:w-auto">
                    Recibir la guía gratis
                </CtaButton>
                {post.secondaryCta && (
                    <p className="mt-3 text-center sm:text-left">
                        <EnlaceFlecha href={post.secondaryCta.link}>{post.secondaryCta.text}</EnlaceFlecha>
                    </p>
                )}
            </Seccion>

            <Seccion tono="papel">
                <h2 className="t-titulo">Sigue leyendo.</h2>
                <ul className="mt-8 border-b-2 border-texto lg:mt-14">
                    {posts
                        .filter((otro) => otro.slug !== post.slug)
                        .slice(0, 3)
                        .map((otro) => (
                            <FilaArticulo key={otro.slug} post={otro} />
                        ))}
                </ul>
            </Seccion>
        </>
    );
}
