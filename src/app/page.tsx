import type { Metadata } from 'next';
import HeroHome from '@/components/home/HeroHome';
import CurvaMetodo from '@/components/home/CurvaMetodo';
import ProgramaHome from '@/components/home/ProgramaHome';
import OtrasFormas from '@/components/home/OtrasFormas';
import TestimoniosHome from '@/components/home/TestimoniosHome';
import QuienSoyHome from '@/components/home/QuienSoyHome';
import FaqHome from '@/components/home/FaqHome';
import { LlamadaGratisCta } from '@/components/servicios/LlamadaGratisCta';
import { VendedoresBand } from '@/components/servicios/VendedoresBand';
import BarraLlamada from '@/components/ui/BarraLlamada';
import { DatosEstructurados } from '@/components/ui/DatosEstructurados';
import { Logos } from '@/components/ui/Logos';
import { Encabezado, Seccion } from '@/components/ui/Seccion';
import { fichaInicio } from '@/lib/datos-estructurados';
import { metadatosInicio } from '@/lib/metadatos';

export const metadata: Metadata = metadatosInicio;

export default function Home() {
    return (
        <>
            <DatosEstructurados datos={fichaInicio} />
            <HeroHome />
            <Seccion className="border-t border-linea py-10 lg:py-14">
                <Logos />
            </Seccion>
            <Seccion tono="papel" id="metodo">
                <Encabezado titulo="La motivación se acaba. El método se queda." className="mb-9 lg:mb-16" />
                <CurvaMetodo />
            </Seccion>
            <ProgramaHome />
            <OtrasFormas />
            <TestimoniosHome />
            <QuienSoyHome />
            <VendedoresBand />
            <FaqHome />
            <LlamadaGratisCta />
            <BarraLlamada />
        </>
    );
}
