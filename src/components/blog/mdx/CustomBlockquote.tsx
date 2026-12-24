// src/components/blog/mdx/CustomBlockquote.tsx

import type { ReactNode } from 'react';

/** La idea que queremos que se recuerde: grande y sola. */
export const CustomBlockquote = ({ children }: { children: ReactNode }) => (
    <blockquote className="my-12 border-y-2 border-texto py-8 text-[1.5rem] font-extrabold leading-[1.2] tracking-[-0.03em] text-balance lg:my-16 lg:py-12 lg:text-[2.25rem] [&_p]:m-0">
        {children}
    </blockquote>
);
