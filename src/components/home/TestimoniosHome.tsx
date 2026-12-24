// src/components/home/TestimoniosHome.tsx
// Resultados contados por clientes, con nombre, cargo y video. En móvil se deslizan con el dedo.

import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { VideoCaso } from '@/components/ui/VideoCaso';
import { testimoniosData } from '@/lib/testimonios';

const DESTACADOS = ['Alex Gualpa', 'Pamela Gaón', 'Zócima Cárdenas', 'Diego Nicolalde'];

const testimonios = DESTACADOS.flatMap((nombre) => testimoniosData.find((testimonio) => testimonio.nombre === nombre) ?? []);

export default function TestimoniosHome() {
    return (
        <Seccion>
            <Encabezado titulo="Mejor que te lo cuenten ellos." />
            <ul className="fila-deslizable mt-9 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
                {testimonios.map((testimonio) => (
                    <li key={testimonio.youtubeVideoId} className="w-[80%] sm:w-[45%] lg:w-auto">
                        <VideoCaso testimonio={testimonio} sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 80vw" />
                    </li>
                ))}
            </ul>
            <EnlaceFlecha href="/casos-de-exito" className="mt-7">
                Ver todos los casos
            </EnlaceFlecha>
        </Seccion>
    );
}
