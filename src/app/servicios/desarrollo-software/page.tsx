// src/app/servicios/desarrollo-software/page.tsx

import type { Metadata } from 'next';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import { AntesDespues } from '@/components/software/AntesDespues';
import { CitaCliente, type Cita } from '@/components/ui/CitaCliente';
import { CtaLlamada } from '@/components/ui/CtaLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { HeroFoto } from '@/components/ui/HeroFoto';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaServicio, migas } from '@/lib/datos-estructurados';
import { metadatosPagina } from '@/lib/metadatos';

const descripcion =
    'Páginas, embudos y sistemas internos hechos a la medida de tu proceso de ventas. Los diseña un equipo que vende, no solo que programa.';

export const metadata: Metadata = metadatosPagina({
    ruta: '/servicios/desarrollo-software',
    titulo: 'Software y embudos a medida para vender | Hugo Herrera',
    descripcion,
    vistaPrevia: 'software',
});

const fichas = [
    fichaServicio({ nombre: 'Software y embudos a medida', descripcion, ruta: '/servicios/desarrollo-software' }),
    migas(['Servicios', '/servicios'], ['Software y embudos a medida', '/servicios/desarrollo-software']),
];

/** Este servicio usa otra agenda: la atiende el asesor de tecnología. */
const AGENDA_SOFTWARE_URL = 'https://calendly.com/hugoherrerateam-imtt/30min';
const NOTA = '30 minutos con un asesor de mi equipo. Sin costo.';

const sistemas = [
    { titulo: 'Para atraer clientes', texto: 'Páginas y embudos que explican lo que vendes, filtran curiosos y te dejan prospectos listos para hablar.' },
    { titulo: 'Para ordenar tu operación', texto: 'Un sistema interno para tus pedidos, clientes y vendedores, que hace solo el trabajo repetitivo.' },
];

const fases = [
    { titulo: 'El plano', texto: 'Dibujamos tu proceso y definimos qué número tiene que mejorar.' },
    { titulo: 'La construcción', texto: 'Lo desarrollamos rápido y liviano, para que cargue bien en cualquier celular.' },
    { titulo: 'La entrega', texto: 'Te entregamos el control y tu equipo aprende a usarlo.' },
];

const citas: Cita[] = [
    {
        texto: 'Pasamos de recibir 2 a 3 reuniones por semana a tener 10, y de mucha mejor calidad. Nos ahorró horas de reuniones sin sentido.',
        nombre: 'Kelvin Izquierdo',
        rol: 'Emprendedor digital',
        foto: '/images/software/kelvin.jpg',
    },
    {
        texto: 'El software a medida que nos entregó Hugo automatizó el 80% del proceso. Ahora mi equipo se dedica a vender, no a llenar excels.',
        nombre: 'Antonio Resurrección',
        rol: 'Comercializadora de productos',
        foto: '/images/software/antonio.jpg',
    },
];

export default function SoftwareParaEmpresasPage() {
    return (
        <>
            <DatosEstructurados datos={fichas} />
            <HeroFoto
                titulo="Tu proceso de ventas, hecho software."
                texto="Páginas, embudos y sistemas a medida, diseñados por un equipo que también vende todos los días."
                foto="/images/software/softwareHeader.jpg"
                alt=""
                encuadre="object-center"
            >
                <CtaLlamada texto="Agendar reunión gratis" href={AGENDA_SOFTWARE_URL} nota={NOTA} />
            </HeroFoto>

            <Seccion tono="papel" id="problemas">
                <Encabezado titulo="El mismo negocio, con y sin sistema." className="mb-8 lg:mb-14" />
                <AntesDespues />
            </Seccion>

            <Seccion>
                <Encabezado titulo="Construyo dos cosas." />
                <ul className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
                    {sistemas.map((sistema, i) => (
                        <li
                            key={sistema.titulo}
                            className={`aparece flex min-h-64 flex-col justify-end rounded-[2rem] p-6 lg:min-h-[26rem] lg:p-12 ${i === 0 ? 'bg-marca text-white' : 'bg-panel ring-1 ring-inset ring-linea'}`}
                        >
                            <h3 className="t-sub lg:text-5xl">{sistema.titulo}</h3>
                            <p className={`t-guia mt-3 ${i === 0 ? 'text-white/90' : 'text-suave'}`}>{sistema.texto}</p>
                        </li>
                    ))}
                </ul>
            </Seccion>

            <Seccion tono="papel" id="proceso">
                <Encabezado titulo="Cómo lo hacemos." />
                <ol className="mt-9 grid gap-x-10 lg:mt-14 lg:grid-cols-3">
                    {fases.map((fase, i) => (
                        <li key={fase.titulo} className="grid grid-cols-[3rem_1fr] border-t-2 border-texto py-5 lg:block lg:pt-6">
                            <span className="text-3xl font-extrabold leading-none tracking-tighter text-acento lg:text-6xl">{i + 1}</span>
                            <span>
                                <h3 className="text-xl font-extrabold leading-tight tracking-tight lg:mt-6 lg:text-3xl">{fase.titulo}</h3>
                                <p className="mt-1 text-base leading-snug text-suave lg:mt-2 lg:text-lg">{fase.texto}</p>
                            </span>
                        </li>
                    ))}
                </ol>
            </Seccion>

            <Seccion>
                <Encabezado titulo="Lo que cambió para ellos." />
                <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
                    {citas.map((cita) => (
                        <CitaCliente key={cita.nombre} cita={cita} />
                    ))}
                </div>
            </Seccion>

            <LlamadaGratisCta
                titulo="¿Qué te gustaría dejar de hacer a mano?"
                texto="Revisamos tu proceso, dónde pierdes tiempo o clientes y qué convendría construir. Te vas con una propuesta de alcance e inversión."
                href={AGENDA_SOFTWARE_URL}
                boton="Agendar reunión gratis"
            />
        </>
    );
}
