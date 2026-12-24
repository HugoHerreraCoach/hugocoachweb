// src/app/servicios/conferencias/page.tsx

import type { Metadata } from 'next';
import { FormatosConferencia } from '@/components/conferencias/FormatosConferencia';
import { FilaEventos } from '@/components/eventos/FilaEventos';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { CitaCliente, type Cita } from '@/components/ui/CitaCliente';
import { EnlaceFlecha } from '@/components/ui/CtaButton';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { HeroFoto } from '@/components/ui/HeroFoto';
import { Logos } from '@/components/ui/Logos';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaServicio, migas } from '@/lib/datos-estructurados';
import { metadatosPagina } from '@/lib/metadatos';

const descripcion =
    'Conferencias y talleres de ventas en los que tu equipo practica y se lleva un guion. Desde USD 2,000, todo incluido en el Perú. Si no te sirve, no me pagas.';

export const metadata: Metadata = metadatosPagina({
    ruta: '/servicios/conferencias',
    titulo: 'Conferencias y talleres de ventas para empresas | Hugo Herrera',
    descripcion,
    vistaPrevia: 'conferencias',
});

const fichas = [
    fichaServicio({ nombre: 'Conferencias y talleres de ventas', descripcion, ruta: '/servicios/conferencias' }),
    migas(['Servicios', '/servicios'], ['Conferencias y talleres de ventas', '/servicios/conferencias']),
];

const temas = [
    { titulo: 'Responder «está caro»', texto: 'Y también «lo voy a pensar». Tu equipo practica qué decir hasta que le sale natural.' },
    { titulo: 'Seguir un mismo guion', texto: 'Armamos la conversación paso a paso, con tu producto. Todos saben qué viene después.' },
    { titulo: 'Defender el precio', texto: 'Con seguridad y sin regalar descuentos a la primera duda del cliente.' },
];

const quedan = [
    { titulo: 'Un manual de ventas hecho para tu empresa', texto: 'Tu forma de vender, paso a paso.' },
    { titulo: '15 días para resolver dudas', texto: 'Tu equipo me escribe y yo respondo.' },
    { titulo: 'Más de 350 videos', texto: 'Acceso de por vida a Lobos de Ventas.' },
    { titulo: '139 respuestas para cerrar', texto: 'El libro digital Cerrador Experto para cada vendedor.' },
    { titulo: 'USD 500 de crédito', texto: 'Para tu siguiente programa o taller conmigo.' },
];

const citas: Cita[] = [
    {
        texto: 'Tras contratarlo, mi equipo de ventas llegó a un siguiente nivel en muy poco tiempo. El sistema que implementa es práctico y funciona.',
        nombre: 'Zócima Cárdenas',
        rol: 'Líder de equipo',
        foto: '/images/conferencias/zocima.jpg',
    },
    {
        texto: 'Su dominio del tema y forma de conectar con el público hicieron que cada minuto fuera valioso.',
        nombre: 'Edith Tovar Pino',
        rol: 'Asistente a conferencia',
        foto: '/images/conferencias/edith.jpg',
    },
    {
        texto: 'Hugo es directo y va al grano. Sales con herramientas que puedes usar al instante.',
        nombre: 'Arnold Gallardo',
        rol: 'Reseña en Google',
        foto: '/images/conferencias/arnold.jpg',
    },
    {
        texto: 'Gracias Hugo por compartir tu conocimiento referente a las ventas y crecimiento personal, excelente líder.',
        nombre: 'David Rea',
        rol: 'Unialfa Inmobiliaria, Ecuador',
        foto: '/images/conferencias/david.jpg',
    },
];

const pasos = [
    { titulo: 'Llamada con mi equipo', texto: '20 minutos para entender tu evento y a tu público.' },
    { titulo: 'Fecha y contrato', texto: 'Uno simple. Al firmarlo, la fecha es tuya.' },
    { titulo: 'El día', texto: 'Tu equipo escucha, practica y se lleva su material.' },
    { titulo: 'Seguimiento', texto: '15 días para que me escriban sus dudas.' },
];

export default function ConferenciasPage() {
    return (
        <>
            <DatosEstructurados datos={fichas} />
            <HeroFoto
                titulo="Menos aplausos. Más ventas."
                texto="Una conferencia en la que tu equipo practica y sale con un guion que puede usar al día siguiente."
                foto="/images/conferencias/conferenciasHeader.jpg"
                alt="Hugo Herrera entre el público durante una conferencia, con las manos en alto"
                encuadre="object-[50%_30%]"
            >
                <CtaLlamada />
                <EnlaceFlecha href="#inversion" className="mt-2">
                    Ver formatos y precios
                </EnlaceFlecha>
            </HeroFoto>

            <Seccion tono="papel" id="intervencion">
                <Encabezado titulo="El lunes, tu equipo ya sabe:" />
                <ol className="mt-8 lg:mt-14">
                    {temas.map((tema) => (
                        <li key={tema.titulo} className="aparece border-t-2 border-texto py-7 lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16 lg:py-12">
                            <h3 className="t-sub lg:text-5xl">{tema.titulo}</h3>
                            <p className="t-guia mt-3 text-suave lg:mt-0">{tema.texto}</p>
                        </li>
                    ))}
                </ol>
            </Seccion>

            <Seccion id="inversion">
                {/* Destinos de los enlaces del menú: abren su formato en las pestañas. */}
                <span id="full-day" className="block scroll-mt-32" />
                <span id="combo" className="block scroll-mt-32" />
                <Encabezado titulo="Elige el formato." className="mb-8 lg:mb-14" />
                <FormatosConferencia />
                <CtaLlamada centrado className="mt-8 lg:mt-12" />
            </Seccion>

            <Seccion tono="azul" id="garantia">
                <h2 className="t-heroe max-w-4xl">Si no te sirve, no me pagas.</h2>
                <p className="t-guia mt-6 max-w-2xl text-suave lg:text-2xl lg:leading-snug">
                    Si a mitad de la sesión tu equipo no tiene un plan claro y herramientas listas para usar, no me pagas. El riesgo lo asumo yo.
                </p>
            </Seccion>

            <Seccion tono="papel">
                <Encabezado titulo="Me voy yo. Esto se queda." texto="Lo que recibe tu equipo con la conferencia." />
                <ul className="mt-9 grid gap-3 lg:mt-14 lg:grid-cols-6 lg:gap-5">
                    {quedan.map((cosa, i) => (
                        <li
                            key={cosa.titulo}
                            className={`aparece rounded-3xl p-6 lg:flex lg:min-h-56 lg:flex-col lg:justify-end lg:p-8 ${
                                i === 0 ? 'bg-marca text-white lg:col-span-4' : 'bg-panel ring-1 ring-inset ring-linea lg:col-span-2'
                            }`}
                        >
                            <h3 className={`font-extrabold leading-tight tracking-tight text-balance ${i === 0 ? 'text-2xl lg:text-4xl' : 'text-xl lg:text-2xl'}`}>{cosa.titulo}</h3>
                            <p className={`mt-1.5 text-base leading-snug lg:text-lg ${i === 0 ? 'text-white/90' : 'text-suave'}`}>{cosa.texto}</p>
                        </li>
                    ))}
                </ul>
            </Seccion>

            <Seccion id="eventos">
                <Encabezado titulo="Más de 10,000 personas en 8 ciudades." className="mb-9 lg:mb-14" />
                <FilaEventos />
            </Seccion>

            <Seccion id="testimonios" className="pb-16 lg:pb-28">
                <Encabezado titulo="4.9 en Google, con más de 180 reseñas." />
                <ul className="fila-deslizable mt-9 lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-2 lg:gap-5 lg:overflow-visible lg:px-0">
                    {citas.map((cita) => (
                        <li key={cita.nombre} className="w-[86%] sm:w-[60%] lg:w-auto">
                            <CitaCliente cita={cita} />
                        </li>
                    ))}
                </ul>
                <Logos className="mt-12 lg:mt-16" />
            </Seccion>

            <Seccion tono="papel">
                <Encabezado titulo="De la llamada al escenario." />
                <ol className="mt-9 grid gap-x-10 lg:mt-14 lg:grid-cols-4">
                    {pasos.map((paso, i) => (
                        <li key={paso.titulo} className="grid grid-cols-[3rem_1fr] border-t-2 border-texto py-5 lg:block lg:pt-6">
                            <span className="text-3xl font-extrabold leading-none tracking-tighter text-acento lg:text-6xl">{i + 1}</span>
                            <span>
                                <h3 className="text-xl font-extrabold leading-tight tracking-tight lg:mt-6 lg:text-2xl">{paso.titulo}</h3>
                                <p className="mt-1 text-base leading-snug text-suave lg:mt-2 lg:text-lg">{paso.texto}</p>
                            </span>
                        </li>
                    ))}
                </ol>
            </Seccion>

            <LlamadaGratisCta titulo="¿Qué fecha tienes en mente?" texto="Cuéntanos de tu evento. En 20 minutos sabrás qué formato te conviene y si la fecha está libre." />
            <BarraLlamada />
        </>
    );
}
