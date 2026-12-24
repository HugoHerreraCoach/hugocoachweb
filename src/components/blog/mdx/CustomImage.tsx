// src/components/blog/mdx/CustomImage.tsx

import Image from 'next/image';

interface CustomImageProps {
    src: string;
    alt: string;
    caption?: string;
}

export const CustomImage = ({ src, alt, caption }: CustomImageProps) => (
    <figure className="-mx-5 my-10 sm:mx-0 lg:my-14">
        <Image src={src} alt={alt} width={1408} height={768} sizes="(min-width: 1024px) 720px, 100vw" className="h-auto w-full sm:rounded-3xl" />
        {caption && <figcaption className="mt-3 px-5 text-base leading-snug text-suave sm:px-0">{caption}</figcaption>}
    </figure>
);
