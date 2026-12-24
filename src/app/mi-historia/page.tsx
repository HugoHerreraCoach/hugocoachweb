// src/app/mi-historia/page.tsx
// La historia de Hugo contada por escenas: una idea por pantalla, con las fotos reales de cada momento.

import type { Metadata } from 'next';
import Image from 'next/image';
import { Intentos } from '@/components/historia/Intentos';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { Seccion } from '@/components/ui/Seccion';
import { fichaHistoria } from '@/lib/datos-estructurados';
import { CONEXIPEMA_URL, EVENTO } from '@/lib/evento';
import { metadatosPagina } from '@/lib/metadatos';

export const metadata: Metadata = metadatosPagina({
    ruta: '/mi-historia',
    titulo: 'Mi historia | Hugo Herrera',
    descripcion: 'Cinco fracasos y un método. La historia de Hugo Herrera, desde una hamburguesería en Cajamarca hasta entrenar a más de 120 equipos de ventas.',
    vistaPrevia: 'historia',
});

const pilares = [
    { titulo: 'Jefes que dirigen', texto: 'Con un plan y números claros, no solo con órdenes.' },
    { titulo: 'Un camino de venta', texto: 'Tan claro que cada vendedor sabe qué hacer cada día.' },
    { titulo: 'Un equipo que se sostiene', texto: 'Que mejora cada semana, sin esperar la próxima charla.' },
];

const hoy = [
    {
        titulo: '120+ equipos comerciales',
        texto: 'Y 20,000 vendedores entrenados.',
        foto: '/images/casosdeexito/unialfaInmobiliaria.jpg',
        alt: 'Hugo Herrera entrenando a un equipo comercial',
        encuadre: 'object-[70%_35%]',
        enlace: { texto: 'Ver los casos', href: '/casos-de-exito' },
    },
    {
        titulo: 'Dos libros',
        texto: 'Cerrador Experto y Líder Experto, además del programa Lobos de Ventas.',
        foto: '/images/negocioslegendarios/firma-libro.jpg',
        alt: 'Hugo Herrera firmando su libro para una lectora',
        encuadre: 'object-[50%_25%]',
        enlace: { texto: 'Ver libros y programas', href: '/servicios#vendedores' },
    },
    {
        titulo: `${EVENTO.cifra} personas en un coliseo`,
        texto: `${EVENTO.nombre}, en Cajamarca, con mi empresa de eventos.`,
        foto: '/images/negocioslegendarios/escenario-hugo.jpg',
        alt: `Hugo Herrera en el escenario de ${EVENTO.nombre}`,
        encuadre: 'object-[50%_65%]',
        enlace: { texto: 'Ver los eventos', href: CONEXIPEMA_URL },
    },
];

export default function MiHistoriaPage() {
    return (
        <>
            <DatosEstructurados datos={fichaHistoria} />
            <div className="hilo pointer-events-none fixed inset-x-0 top-16 z-40 h-1 origin-left scale-x-0 bg-marca lg:top-[72px]" aria-hidden="true" />

            {/* Escena 1: se entra por el final del primer negocio, no por el currículum. */}
            <section data-tono="negro" className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-fondo text-texto lg:min-h-[calc(100svh-72px)]">
                <Image
                    src="/images/historia/scaryBurger.jpg"
                    alt="Puesto de hamburguesas en la cochera de una casa, el primer negocio de Hugo Herrera"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="100vw"
                    className="foto-asienta -z-10 object-cover object-[45%_50%]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-40% to-black/20" aria-hidden="true" />
                <div className="contenido pb-14 lg:pb-24">
                    <p className="sube text-base font-semibold text-white/85 lg:text-xl">Mi primer negocio, en la cochera de un amigo.</p>
                    <h1 className="t-heroe sube mt-3 max-w-5xl [animation-delay:90ms]">Cinco fracasos y un método.</h1>
                    <p className="t-guia sube mt-5 max-w-xl text-white/85 [animation-delay:180ms]">
                        Hoy lo usan más de 120 equipos de ventas. Así lo encontré.
                    </p>
                </div>
            </section>

            <Seccion>
                <h2 className="t-titulo aparece max-w-4xl">El mejor alumno del colegio. El peor en su primer negocio.</h2>
                <p className="t-guia aparece mt-5 max-w-2xl text-suave">
                    Todos daban por hecho que me iría bien. A los 17 años quería un negocio propio más que cualquier otra cosa, y lo intenté todo.
                </p>
                <div className="mt-9 lg:mt-16">
                    <Intentos />
                </div>
                <p className="aparece t-sub mt-14 max-w-3xl lg:mt-24 lg:text-4xl">
                    Siempre el mismo final. Trabajaba hasta agotarme y no entendía por qué nada funcionaba.
                </p>
            </Seccion>

            <Seccion tono="papel" className="py-20 lg:py-36">
                <div className="lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-24">
                    <div>
                        <p className="t-guia text-suave">Cuando cerró el último me sentí un fraude. Entonces leí esto:</p>
                        <blockquote className="t-titulo aparece mt-6 max-w-4xl">«Si quieres tener éxito en la vida, necesitas ser un buen negociador y un buen orador.»</blockquote>
                        <p className="mt-5 text-lg font-bold">Robert Kiyosaki</p>
                        <p className="t-guia mt-8 max-w-2xl text-suave">No me faltaba esfuerzo. Me faltaba una habilidad: vender. Me obsesioné con aprenderla.</p>
                    </div>
                    <Image src="/images/historia/padreRicoBook.png" alt="Libro Padre Rico, Padre Pobre" width={340} height={539} className="mx-auto mt-10 hidden h-auto w-64 lg:mt-0 lg:block" />
                </div>
            </Seccion>

            <Seccion>
                <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-20">
                    <div className="relative -mx-5 aspect-[4/3] overflow-hidden md:mx-0 md:rounded-[2rem]">
                        <Image
                            src="/images/historia/taxiPlus.jpg"
                            alt="Hugo Herrera de pie frente a un pequeño grupo, en una de sus primeras sesiones con empresas"
                            fill
                            sizes="(min-width: 1024px) 560px, 100vw"
                            className="foto-asienta object-cover object-[75%_50%]"
                        />
                    </div>
                    <div className="mt-8 lg:mt-0">
                        <h2 className="t-titulo aparece">Y un día me pidieron algo más.</h2>
                        <p className="t-guia aparece mt-5 text-suave">
                            Con lo que aprendí empecé a dar coaching a empresas. El ambiente mejoraba y los dueños me recomendaban. Hasta que uno me dijo:
                        </p>
                        <p className="aparece mt-6 w-fit max-w-md rounded-3xl rounded-bl-md bg-panel px-5 py-4 text-lg font-semibold leading-snug ring-1 ring-inset ring-linea lg:text-xl">
                            Hugo, esto es increíble. ¿Podrías preparar un entrenamiento de ventas para ellos?
                        </p>
                        <p className="aparece ml-auto mt-3 w-fit rounded-3xl rounded-br-md bg-marca px-5 py-4 text-lg font-semibold leading-snug text-white lg:text-xl">Sí.</p>
                        <p className="t-guia aparece mt-6 text-suave">Llevaba años estudiando ventas. ¿Qué tan difícil podía ser?</p>
                    </div>
                </div>
            </Seccion>

            {/* Escena central: el quinto fracaso. La curva sube y se cae, como las ventas de esas empresas. */}
            <section data-tono="negro" className="relative isolate overflow-hidden bg-fondo text-texto">
                <Image
                    src="/images/historia/racser3.jpg"
                    alt="Hugo Herrera con un equipo de ventas celebrando al terminar un entrenamiento"
                    width={1000}
                    height={750}
                    sizes="100vw"
                    className="h-[62svh] w-full object-cover object-[60%_50%] lg:h-[80svh]"
                />
                <div className="absolute inset-x-0 top-0 h-[62svh] bg-gradient-to-t from-black via-black/20 to-black/30 lg:h-[80svh]" aria-hidden="true" />
                <div className="contenido relative -mt-32 pb-16 lg:-mt-64 lg:pb-28">
                    <h2 className="t-titulo aparece max-w-3xl">Salían motivados. Las ventas subían. Unas semanas.</h2>
                    <svg viewBox="0 0 400 150" fill="none" className="mt-8 w-full max-w-4xl overflow-visible lg:mt-12" aria-hidden="true">
                        <path d="M4 142 H396" stroke="var(--c-linea)" strokeWidth={1.5} />
                        <path
                            className="traza-al-ver"
                            pathLength={1}
                            d="M6 118 C50 112 74 98 104 58 C124 30 146 16 168 20 C200 26 206 80 244 104 C284 126 336 122 394 124"
                            stroke="#0a4afc"
                            strokeWidth={7}
                            strokeLinecap="round"
                        />
                    </svg>
                    <p className="t-guia mt-8 max-w-2xl text-suave lg:mt-12">
                        Después llegaba la misma llamada: «Hugo, volvimos a lo de antes». Mi límite fue una empresa de 70 vendedores. Di mi mejor entrenamiento. Semanas después, el dueño me
                        dijo:
                    </p>
                    <blockquote className="t-heroe aparece mt-8 max-w-5xl lg:mt-12">«Aprecio el esfuerzo, pero las ventas siguen exactamente igual.»</blockquote>
                    <p className="t-guia mt-6 font-bold">Ese fue el quinto.</p>
                </div>
            </section>

            <Seccion tono="papel">
                <h2 className="t-titulo aparece max-w-4xl">Esta vez no culpé a los vendedores. Fui a verlos trabajar.</h2>
                <div className="mt-9 grid gap-9 lg:mt-16 lg:grid-cols-2 lg:gap-8">
                    <figure className="aparece">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                            <Image src="/images/historia/racser1.jpg" alt="Hugo Herrera junto a un vendedor durante su ruta" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                        </div>
                        <figcaption className="t-guia mt-4">
                            <strong className="font-bold">Los acompañé en sus rutas.</strong> <span className="text-suave">Algunos usaban lo que enseñé. Otros ya habían vuelto a sus viejos hábitos.</span>
                        </figcaption>
                    </figure>
                    <figure className="aparece lg:mt-24">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                            <Image src="/images/historia/racser2.jpg" alt="Hugo Herrera en una reunión con el equipo de ventas" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                        </div>
                        <figcaption className="t-guia mt-4">
                            <strong className="font-bold">Me senté en sus reuniones.</strong> <span className="text-suave">Los jefes solo apagaban el incendio del día. No había plan ni seguimiento.</span>
                        </figcaption>
                    </figure>
                </div>
            </Seccion>

            <Seccion tono="azul" className="flex min-h-[80svh] items-center py-20 lg:py-36">
                <h2 className="t-heroe max-w-5xl">El problema nunca fue el vendedor. Faltaba un sistema que lo sostuviera.</h2>
            </Seccion>

            <Seccion>
                <div className="lg:grid lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-20">
                    <div>
                        <h2 className="t-titulo aparece">Así que dejé de enseñar y me puse a dirigir.</h2>
                        <p className="t-guia aparece mt-5 text-suave">
                            Me hice una pregunta incómoda: ¿sabía yo construir ese sistema en el mundo real? La respuesta honesta era no. No podía seguir vendiendo algo incompleto.
                        </p>
                        <p className="t-guia aparece mt-4 text-suave">
                            Pausé mi negocio y acepté un puesto de gerente de ventas en una inmobiliaria. Ahí entendí que dirigir no es dar un discurso. Es planificar, escuchar y corregir, todos los
                            días. Las ventas empezaron a crecer y, esta vez, siguieron creciendo.
                        </p>
                    </div>
                    <div className="relative mx-auto mt-10 aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] lg:mt-0">
                        <Image src="/images/historia/inmobiliaria.jpg" alt="Hugo Herrera en su etapa como gerente de ventas de una inmobiliaria" fill sizes="(min-width: 1024px) 450px, 100vw" className="foto-asienta object-cover object-top" />
                    </div>
                </div>
            </Seccion>

            <Seccion tono="papel">
                <h2 className="t-titulo aparece">Por eso ahora trabajo así.</h2>
                <ol className="mt-8 lg:mt-14">
                    {pilares.map((pilar, i) => (
                        <li key={pilar.titulo} className="aparece grid grid-cols-[3.25rem_1fr] border-t-2 border-texto py-6 lg:grid-cols-[8rem_1.2fr_1fr] lg:items-center lg:gap-10 lg:py-10">
                            <span className="text-4xl font-extrabold leading-none tracking-tighter text-acento lg:text-7xl">{i + 1}</span>
                            <h3 className="t-sub lg:text-4xl">{pilar.titulo}</h3>
                            <p className="t-guia col-start-2 mt-1.5 text-suave lg:col-start-3 lg:mt-0">{pilar.texto}</p>
                        </li>
                    ))}
                </ol>
            </Seccion>

            <Seccion>
                <h2 className="t-titulo aparece">De una cochera a un coliseo.</h2>
                <ul className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-3 lg:gap-5">
                    {hoy.map((item) => (
                        <li key={item.titulo} className="aparece overflow-hidden rounded-[2rem] bg-panel ring-1 ring-inset ring-linea">
                            <div className="relative aspect-[3/2] lg:aspect-[4/3]">
                                <Image src={item.foto} alt={item.alt} fill sizes="(min-width: 1024px) 380px, 100vw" className={`object-cover ${item.encuadre}`} />
                            </div>
                            <div className="p-6 lg:p-7">
                                <h3 className="text-2xl font-extrabold leading-tight tracking-tight">{item.titulo}</h3>
                                <p className="mt-1.5 text-base leading-snug text-suave">{item.texto}</p>
                                <EnlaceFlecha href={item.enlace.href} className="mt-2">
                                    {item.enlace.texto}
                                </EnlaceFlecha>
                            </div>
                        </li>
                    ))}
                </ul>
                <p className="t-guia mt-10 max-w-3xl text-suave lg:mt-14">
                    Hoy dirijo a más de 25 personas en Cajamarca. También creamos ConexiGO, el sistema con el que los equipos registran clientes y ventas.
                </p>
                <div className="mt-10 rounded-[2rem] bg-panel p-6 ring-1 ring-inset ring-linea lg:mt-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
                    <div>
                        <h3 className="t-sub">¿Prefieres leerlo a tu ritmo?</h3>
                        <p className="mt-2 text-base leading-snug text-suave lg:text-lg">Te regalo mi libro físico Líder Experto. Solo pagas el envío.</p>
                    </div>
                    <EnlaceFlecha href="https://liderexperto.hugoherreracoach.com/" className="mt-3 shrink-0 lg:mt-0">
                        Quiero mi libro
                    </EnlaceFlecha>
                </div>
            </Seccion>

            <LlamadaGratisCta titulo="Ahórrate mis cinco fracasos." texto="Cuéntanos cómo vende hoy tu equipo. En 20 minutos sabrás qué servicio te conviene y cuánto cuesta." />
            <BarraLlamada />
        </>
    );
}
