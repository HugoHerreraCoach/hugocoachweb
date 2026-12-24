// src/components/home/HeroHome.tsx
// Finalidad: que en 5 segundos, desde el celular, un gerente entienda qué gana, vea una prueba y pueda agendar.
// La línea azul es la idea de toda la web: ventas a saltos que, con un método, se sostienen.

import Image from 'next/image';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { EnlaceFlecha } from '@/components/ui/CtaButton';

const pruebas = [
    { valor: '120+', etiqueta: 'equipos comerciales' },
    { valor: '20,000', etiqueta: 'vendedores entrenados' },
    { valor: '4.9', etiqueta: 'en Google, 180+ reseñas' },
];

/** En el celular la línea cruza la foto; en pantallas grandes pasa detrás de Hugo y sale por encima del hombro. */
const TRAZOS = {
    celular: 'M-6 232 L26 176 L50 262 L84 150 L108 248 L140 190 C172 128 204 150 238 122 C286 84 330 74 410 14',
    escritorio: 'M-6 214 L18 246 L44 172 L68 262 L98 158 L124 236 C168 214 204 168 250 146 C318 122 356 96 410 6',
};

function LineaVentas({ trazo, className }: { trazo: keyof typeof TRAZOS; className: string }) {
    return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" fill="none" aria-hidden="true" className={`traza ${className}`}>
            <path d={TRAZOS[trazo]} stroke="#0a4afc" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
    );
}

export default function HeroHome() {
    return (
        <section id="inicio" data-tono="negro" className="relative isolate overflow-hidden bg-fondo text-texto">
            <LineaVentas
                trazo="escritorio"
                className="absolute right-0 top-[6%] -z-10 hidden h-[78%] w-[48%] xl:w-[52%] [mask-image:linear-gradient(to_right,transparent_4%,black_20%)] lg:block"
            />
            <div className="contenido relative lg:grid lg:min-h-[min(50rem,calc(100dvh-72px))] lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-10">
                <div className="pt-8 lg:py-20">
                    <h1 className="t-heroe sube">Haz que tu equipo venda todos los meses.</h1>
                    <p className="t-guia sube mt-5 max-w-xl text-suave [animation-delay:90ms] lg:mt-8">
                        Voy a tu empresa, practico con tus vendedores y dejo un método que sigue funcionando cuando me voy.
                    </p>
                    <div className="sube mt-7 flex flex-col gap-2 [animation-delay:180ms] lg:mt-10 lg:flex-row lg:items-start lg:gap-8">
                        <CtaLlamada />
                        <EnlaceFlecha href="/servicios" className="self-center lg:mt-1.5 lg:self-auto">
                            Ver servicios y precios
                        </EnlaceFlecha>
                    </div>
                </div>

                <div className="relative -mx-5 mt-2 h-[23rem] md:-mx-10 lg:mx-0 lg:mt-0 lg:h-[44rem] lg:self-end">
                    <LineaVentas trazo="celular" className="absolute inset-x-0 bottom-[6%] -z-10 h-[82%] w-full lg:hidden" />
                    <Image
                        src="/images/hugoHeader.png"
                        alt="Hugo Herrera, entrenador de equipos de ventas"
                        width={1000}
                        height={1500}
                        priority
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 480px, 300px"
                        className="absolute left-1/2 top-0 h-auto w-[19rem] max-w-none -translate-x-1/2 lg:top-auto lg:bottom-0 lg:w-[30rem]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/80 to-transparent" aria-hidden="true" />
                </div>
            </div>

            <div className="relative -mt-20 lg:-mt-24 lg:border-t lg:border-linea lg:bg-black/70 lg:backdrop-blur-md">
                <dl className="contenido grid grid-cols-3 gap-4 pb-10 lg:py-8">
                    {pruebas.map((prueba) => (
                        <div key={prueba.valor} className="flex flex-col-reverse justify-end lg:flex-row-reverse lg:items-center lg:justify-end lg:gap-4">
                            <dt className="mt-1.5 text-[0.8125rem] leading-tight text-suave lg:mt-0 lg:max-w-36 lg:text-base">{prueba.etiqueta}</dt>
                            <dd className="text-[min(1.625rem,6.6vw)] font-extrabold leading-none tracking-tighter lg:text-5xl">{prueba.valor}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
