import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Confirmacion } from '@/components/recursos/Confirmacion';

export const metadata: Metadata = {
    title: 'Revisa tu correo | Hugo Herrera',
    robots: { index: false },
};

export default function GraciasPage() {
    return (
        <Suspense fallback={<div className="min-h-dvh bg-black" />}>
            <Confirmacion />
        </Suspense>
    );
}
