// src/app/libro-de-reclamaciones/page.tsx

import type { Metadata } from 'next';
import { FormularioReclamo } from '@/components/legal/FormularioReclamo';

export const metadata: Metadata = {
    title: 'Libro de Reclamaciones | Hugo Herrera',
    description: 'Registra un reclamo o una queja. Recibes una copia en tu correo y respuesta en un plazo de 15 días hábiles.',
};

export default function LibroReclamacionesPage() {
    return <FormularioReclamo />;
}
