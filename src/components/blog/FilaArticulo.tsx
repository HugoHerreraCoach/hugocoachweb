// src/components/blog/FilaArticulo.tsx
// Un artículo en una lista: foto pequeña y título grande. Toda la fila se toca.

import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/types';

export function FilaArticulo({ post }: { post: Post }) {
    return (
        <li className="border-t-2 border-texto">
            <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[1fr_6.5rem] items-start gap-5 py-6 lg:grid-cols-[1fr_16rem] lg:items-center lg:gap-16 lg:py-9">
                <span className="min-w-0">
                    <span className="block text-base text-suave">
                        {post.category}, {post.readingTime} min
                    </span>
                    <span className="mt-1.5 block text-xl font-extrabold leading-[1.12] tracking-[-0.03em] text-pretty transition-colors group-hover:text-acento lg:text-4xl">{post.title}</span>
                </span>
                <span className="relative block aspect-square overflow-hidden rounded-2xl bg-panel lg:aspect-[16/10] lg:rounded-3xl">
                    <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 256px, 104px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
            </Link>
        </li>
    );
}
