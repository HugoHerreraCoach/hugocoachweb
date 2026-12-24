// src/components/blog/mdx/InfoBox.tsx

import type { ReactNode } from 'react';

interface InfoBoxProps {
    children: ReactNode;
    /** La usan los artículos; hoy todas se ven igual. */
    variant?: 'info' | 'warning' | 'success';
}

export const InfoBox = ({ children }: InfoBoxProps) => (
    <aside className="my-9 rounded-3xl bg-panel p-6 text-lg font-semibold leading-relaxed ring-1 ring-inset ring-linea lg:my-12 lg:p-9 lg:text-xl [&_p]:m-0">{children}</aside>
);
