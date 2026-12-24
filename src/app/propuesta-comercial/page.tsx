import type { Metadata } from 'next';
import { Propuesta } from '@/components/dossier/Propuesta';
import { metadatosPagina } from '@/lib/metadatos';

export const metadata: Metadata = {
    ...metadatosPagina({
        ruta: '/propuesta-comercial',
        titulo: 'Propuesta Comercial | Hugo Herrera',
        descripcion: 'Propuesta del Programa de Aceleración Comercial. Documento confidencial.',
        vistaPrevia: 'propuesta',
    }),
    robots: { index: false, follow: false },
};

interface Props {
    searchParams: Promise<{ empresa?: string | string[] }>;
}

/** Algunos enlaces ya enviados traen el nombre codificado dos veces; un "%" suelto no debe romper la página. */
function nombreEmpresa(valor: string): string {
    try {
        return decodeURIComponent(valor).replace(/\+/g, ' ').trim();
    } catch {
        return valor.trim();
    }
}

export default async function PropuestaComercialPage({ searchParams }: Props) {
    const { empresa = '' } = await searchParams;
    return <Propuesta empresa={nombreEmpresa(Array.isArray(empresa) ? empresa[0] : empresa)} />;
}
