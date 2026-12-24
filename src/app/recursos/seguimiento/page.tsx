import { PaginaRecurso } from '@/components/recursos/PaginaRecurso';
import { metadatosRecurso } from '@/lib/recursos';

export const metadata = metadatosRecurso('seguimiento');

export default function Page() {
    return <PaginaRecurso id="seguimiento" />;
}
