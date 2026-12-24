// src/app/libro-de-reclamaciones/page.tsx

import type { Metadata } from 'next';
import { FormularioReclamo } from '@/components/legal/FormularioReclamo';
import { metadatosPagina } from '@/lib/metadatos';

export const metadata: Metadata = metadatosPagina({
    ruta: '/libro-de-reclamaciones',
    titulo: 'Libro de Reclamaciones | Hugo Herrera',
    descripcion: 'Registra un reclamo o una queja. Recibes una copia en tu correo y respuesta en un plazo de 15 días hábiles.',
    vistaPrevia: 'inicio',
});

export default function LibroReclamacionesPage() {
    return <FormularioReclamo />;
}
