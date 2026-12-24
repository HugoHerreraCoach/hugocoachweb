// src/components/home/QuienSoyHome.tsx
// Quién entra a tu empresa: la historia en tres frases y la escala de los eventos, sobre una foto real.

import Image from 'next/image';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { Seccion } from '@/components/ui/Seccion';
import { CONEXIPEMA_URL, EVENTO, TRAYECTORIA } from '@/lib/evento';

export default function QuienSoyHome() {
    return (
        <Seccion completa id="eventos" className="relative isolate overflow-hidden">
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-[46rem]">
                <Image
                    src="/images/negocioslegendarios/escenario-hugo.jpg"
                    alt={`Hugo Herrera en el escenario de ${EVENTO.nombre}, frente a un coliseo lleno en Cajamarca`}
                    fill
                    sizes="100vw"
                    className="foto-asienta object-cover object-[50%_70%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 via-45% to-black/30 lg:from-12%" aria-hidden="true" />
            </div>

            <div className="contenido relative -mt-24 pb-20 lg:-mt-32 lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16 lg:pb-28">
                <h2 className="t-titulo aparece">Fracasé cinco veces antes de encontrar el método.</h2>
                <div className="aparece mt-5 lg:mt-0">
                    <p className="t-guia text-suave lg:text-white/85">
                        Primero con negocios propios. Después, entrenando equipos que a las pocas semanas volvían a lo de antes. De ahí salió mi forma de trabajar. Hoy dirijo a más de
                        25 personas y mis eventos han reunido a {TRAYECTORIA.asistentes} asistentes en {TRAYECTORIA.ciudades} ciudades.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-8">
                        <EnlaceFlecha href="/mi-historia">Leer mi historia</EnlaceFlecha>
                        <EnlaceFlecha href={CONEXIPEMA_URL}>Ver mis eventos</EnlaceFlecha>
                    </div>
                </div>
            </div>
        </Seccion>
    );
}
