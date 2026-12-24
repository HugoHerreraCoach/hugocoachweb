// src/app/casos-de-exito/page.tsx
// Orden pensado para un gerente: primero empresas como la suya, luego voces, reseñas, eventos y libros.

import type { Metadata } from 'next';
import Image from 'next/image';
import { MuroVideos } from '@/components/casosDeExito/MuroVideos';
import { FilaEventos } from '@/components/eventos/FilaEventos';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { HeroFoto } from '@/components/ui/HeroFoto';
import { Logos } from '@/components/ui/Logos';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { metadatosPagina } from '@/lib/metadatos';

export const metadata: Metadata = metadatosPagina({
    ruta: '/casos-de-exito',
    titulo: 'Casos de éxito y reseñas | Hugo Herrera',
    descripcion:
        'Empresas y equipos de ventas que ya trabajaron con Hugo Herrera: videos, más de 180 reseñas en Google con 4.9 de calificación y eventos en 8 ciudades del Perú.',
    vistaPrevia: 'casos',
});

const RESENAS_GOOGLE_URL =
    'https://www.google.com/search?q=Hugo+Herrera+Coach+Opiniones&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-EwD0jM5nya9iE3X-y2aq5X2sfMZg5mwQ0sa1YSFAiKjcE78QCnqQNnweQ_rLcKaoHYX5YiPkPyxPch_M-pNmK00AOeUL-LQMDazu1R-6-W2WKwu1og%3D%3D';

const empresas = [
    {
        nombre: 'Dabcon Perú',
        texto: 'Armamos una rutina de ventas que se puede medir. Duplicaron los números clave de su equipo.',
        foto: '/images/casosdeexito/dabconPeru.jpg',
        encuadre: 'object-[45%_30%]',
        destacado: true,
    },
    {
        nombre: 'CCT Inmobiliaria',
        texto: 'Creamos un guion para todo el equipo y subieron sus ventas.',
        foto: '/images/casosdeexito/cctInmobiliaria.jpg',
        encuadre: 'object-[60%_40%]',
    },
    {
        nombre: 'Unialfa, Ecuador',
        texto: 'Definimos un proceso claro para que más visitas terminen en venta.',
        foto: '/images/casosdeexito/unialfaInmobiliaria.jpg',
        encuadre: 'object-[70%_35%]',
    },
    {
        nombre: 'Financiera Ayni',
        texto: 'Diseñamos un método para que sus ventas crezcan de forma constante.',
        foto: '/images/casosdeexito/tallerAyni.jpg',
        encuadre: 'object-center',
    },
];

/** Reseñas públicas de Google: recortadas y con la ortografía corregida, sin cambiar lo que dicen. */
const resenas = [
    {
        nombre: 'Heriberto Chavez Tocas',
        texto: 'Asistir a una de sus conferencias de ventas es una experiencia extraordinaria. Gracias a él aprendí y me sumergí en este mundo tan maravilloso llamado bienes raíces.',
    },
    {
        nombre: 'Marta Cecilia Hernandez Ramirez',
        texto: 'Desde Colombia, estoy muy agradecida con Hugo. Trabajo en ventas y verdad que el aprendizaje es muy valioso, recomendado al 100 %.',
    },
    {
        nombre: 'Jazmin Escobar',
        texto: 'Sin duda alguna los conocimientos adquiridos en su taller de ventas me servirán de mucho para ir escalando mis objetivos.',
    },
];

const mentores = [
    { nombre: 'Jürgen Klarić', foto: '/images/casosdeexito/jurgenKlaric.jpg' },
    { nombre: 'Alex Dey', foto: '/images/casosdeexito/alexDey.jpg' },
    { nombre: 'Margarita Pasos', foto: '/images/casosdeexito/margaritaPasos.jpg' },
    { nombre: 'Germán Kuttnick', foto: '/images/casosdeexito/germanKutnick.jpg' },
];

const comunidad = [
    { red: 'TikTok', valor: '280k+' },
    { red: 'Facebook', valor: '30k+' },
    { red: 'Instagram', valor: '16k+' },
    { red: 'LinkedIn', valor: '3k+' },
];

const lectores = [
    { src: '/images/casosdeexito/cerrador1.jpg', alt: 'Una lectora muestra su libro Cerrador Experto recién llegado', width: 760, height: 1280 },
    { src: '/images/casosdeexito/cerrador2.jpg', alt: 'Mensaje de un vendedor que agradece por el libro', width: 589, height: 1280 },
    { src: '/images/casosdeexito/cerrador3.jpg', alt: 'Mensaje de una lectora que recibió el libro', width: 589, height: 1280 },
];

export default function CasosDeExitoPage() {
    return (
        <>
            <HeroFoto
                titulo="Resultados, no promesas."
                texto="120+ equipos comerciales y 20,000 vendedores entrenados. Escucha a los que ya pasaron por esto."
                foto="/images/casosdeexito/casosHeader.jpg"
                alt="Hugo Herrera sonriendo frente al público de un coliseo"
                encuadre="object-[50%_30%]"
            >
                <CtaLlamada />
            </HeroFoto>

            <Seccion tono="papel" id="videos">
                <Encabezado titulo="Que te lo cuenten ellos." className="mb-8 lg:mb-14" />
                <MuroVideos />
            </Seccion>

            <Seccion id="empresas">
                <Encabezado titulo="Qué cambió en estas empresas." />
                <ul className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-6 lg:gap-5">
                    {empresas.map((empresa) => (
                        <li
                            key={empresa.nombre}
                            className={`relative isolate flex flex-col justify-end overflow-hidden rounded-[2rem] bg-panel ${
                                empresa.destacado ? 'min-h-[27rem] lg:col-span-6 lg:min-h-[36rem]' : 'min-h-[22rem] lg:col-span-2 lg:min-h-[28rem]'
                            }`}
                        >
                            <Image
                                src={empresa.foto}
                                alt={`Hugo Herrera trabajando con el equipo de ${empresa.nombre}`}
                                fill
                                sizes={empresa.destacado ? '(min-width: 1024px) 1200px, 100vw' : '(min-width: 1024px) 390px, 100vw'}
                                className={`-z-10 object-cover ${empresa.encuadre}`}
                            />
                            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 via-40% to-transparent" aria-hidden="true" />
                            <div className="p-6 lg:p-8">
                                {empresa.destacado && <p className="mb-3 w-fit rounded-full bg-marca px-3.5 py-1 text-sm font-bold">Caso destacado</p>}
                                <h3 className={`font-extrabold leading-tight tracking-tight ${empresa.destacado ? 'text-3xl lg:text-5xl' : 'text-2xl'}`}>{empresa.nombre}</h3>
                                <p className={`mt-2 leading-snug text-white/90 ${empresa.destacado ? 'max-w-xl text-lg lg:text-2xl lg:leading-snug' : 'text-base'}`}>{empresa.texto}</p>
                            </div>
                        </li>
                    ))}
                </ul>
                <Logos className="mt-14 lg:mt-20" />
            </Seccion>

            <Seccion tono="papel" id="resenas">
                <div className="lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                    <div>
                        <p className="text-[8.5rem] font-extrabold leading-[0.8] tracking-[-0.06em] text-acento lg:text-[14rem]">4.9</p>
                        <h2 className="t-sub mt-6 lg:mt-10">en Google, con más de 180 reseñas.</h2>
                        <EnlaceFlecha href={RESENAS_GOOGLE_URL} className="mt-3">
                            Leerlas en Google
                        </EnlaceFlecha>
                    </div>
                    <ul className="mt-8 lg:mt-0">
                        {resenas.map((resena) => (
                            <li key={resena.nombre} className="aparece border-t-2 border-texto py-6 lg:py-9">
                                <blockquote className="text-lg font-semibold leading-snug tracking-tight text-pretty lg:text-2xl lg:leading-snug">«{resena.texto}»</blockquote>
                                <p className="mt-3 text-base text-suave">{resena.nombre}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </Seccion>

            <Seccion id="eventos">
                <Encabezado titulo="Y frente a miles." className="mb-9 lg:mb-14" />
                <FilaEventos />
            </Seccion>

            <Seccion className="pb-16 lg:pb-28">
                <Encabezado titulo="De quiénes sigo aprendiendo." texto="Hemos compartido escenario y sesiones de trabajo. Ponen a prueba mi método y lo mejoran." />
                <ul className="mt-9 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-5">
                    {mentores.map((mentor) => (
                        <li key={mentor.nombre}>
                            <div className="relative aspect-square overflow-hidden rounded-3xl bg-panel">
                                <Image src={mentor.foto} alt={`Hugo Herrera con ${mentor.nombre}`} fill sizes="(min-width: 1024px) 290px, 50vw" className="object-cover" />
                            </div>
                            <p className="mt-3 text-base font-bold leading-tight lg:text-lg">{mentor.nombre}</p>
                        </li>
                    ))}
                </ul>
                <dl className="mt-14 grid grid-cols-2 gap-x-4 gap-y-7 border-t border-linea pt-8 lg:mt-20 lg:grid-cols-4">
                    {comunidad.map((item) => (
                        <div key={item.red} className="flex flex-col-reverse">
                            <dt className="mt-1 text-base text-suave">en {item.red}</dt>
                            <dd className="text-4xl font-extrabold leading-none tracking-tighter lg:text-6xl">{item.valor}</dd>
                        </div>
                    ))}
                </dl>
            </Seccion>

            <Seccion tono="papel">
                <Encabezado titulo="Mensajes de quienes leyeron el libro." texto="Cerrador Experto: 139 respuestas para cerrar una venta." />
                <ul className="fila-deslizable mt-9 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
                    {lectores.map((lector) => (
                        <li key={lector.src} className="w-[68%] overflow-hidden rounded-3xl ring-1 ring-linea sm:w-[40%] lg:w-auto">
                            <Image src={lector.src} alt={lector.alt} width={lector.width} height={lector.height} sizes="(min-width: 1024px) 380px, 68vw" className="aspect-[1/2] w-full object-cover object-top lg:aspect-[3/4]" />
                        </li>
                    ))}
                </ul>
                <EnlaceFlecha href="https://cerradorexperto.hugoherreracoach.com/" className="mt-7">
                    Ver el libro
                </EnlaceFlecha>
            </Seccion>

            <LlamadaGratisCta titulo="Tu equipo puede ser el siguiente." />
            <BarraLlamada />
        </>
    );
}
