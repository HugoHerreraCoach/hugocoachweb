// src/components/layout/Footer.tsx

import Link from 'next/link';
import Image from 'next/image';
import { columnasFooter } from '@/lib/navegacion';
import { WHATSAPP_URL } from '@/lib/servicios';

const redes = [
    { nombre: 'Instagram', href: 'https://www.instagram.com/hugoherreracoach', icono: 'instagramIcon.png' },
    { nombre: 'Facebook', href: 'https://www.facebook.com/hugoherreracoach/', icono: 'facebookIcon.png' },
    { nombre: 'TikTok', href: 'https://www.tiktok.com/@hugoherreracoach', icono: 'tiktokIcon.png' },
    { nombre: 'LinkedIn', href: 'https://www.linkedin.com/in/hugoherreracoach/', icono: 'linkeinIcon.png' },
    { nombre: 'WhatsApp', href: WHATSAPP_URL, icono: 'whatsappIcon.png' },
    { nombre: 'YouTube', href: 'https://www.youtube.com/@hugoherreracoach', icono: 'youtubeIcon.png' },
] as const;

const legales = [
    { etiqueta: 'Política de Privacidad', href: '/politica-de-privacidad' },
    { etiqueta: 'Términos de Servicio', href: '/terminos-de-servicio' },
    { etiqueta: 'Libro de Reclamaciones', href: '/libro-de-reclamaciones' },
] as const;

export default function Footer() {
    return (
        <footer data-tono="negro" className="border-t border-white/10 bg-fondo text-texto">
            <div className="contenido pb-10 pt-14 lg:pt-20">
                <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
                    {columnasFooter.map((columna) => (
                        <div key={columna.titulo}>
                            <h2 className="text-[0.9375rem] font-extrabold tracking-tight">{columna.titulo}</h2>
                            <ul className="mt-2">
                                {columna.enlaces.map((enlace) => (
                                    <li key={enlace.etiqueta}>
                                        <Link
                                            href={enlace.href}
                                            target={enlace.externo ? '_blank' : undefined}
                                            rel={enlace.externo ? 'noopener noreferrer' : undefined}
                                            className="flex min-h-11 items-center text-[0.9375rem] leading-tight text-suave transition-colors hover:text-texto lg:min-h-10"
                                        >
                                            {enlace.etiqueta}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <ul className="mt-12 flex justify-between border-t border-linea pt-6 sm:justify-start sm:gap-3">
                    {redes.map((red) => (
                        <li key={red.nombre}>
                            <Link
                                href={red.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={red.nombre}
                                className="flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-panel"
                            >
                                <Image src={`/icons/${red.icono}`} alt="" width={64} height={64} className={`object-contain ${red.nombre === 'YouTube' ? 'h-7 w-7 translate-y-1' : 'h-6 w-6'}`} />
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="mt-6 flex items-end justify-between gap-6">
                    <div>
                        <ul className="lg:flex lg:gap-6">
                            {legales.map((legal) => (
                                <li key={legal.href}>
                                    <Link href={legal.href} className="flex min-h-11 items-center text-sm text-suave transition-colors hover:text-texto">
                                        {legal.etiqueta}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-2 text-sm text-suave">© {new Date().getFullYear()} Hugo Herrera. Todos los derechos reservados.</p>
                    </div>
                    {/* Aviso oficial de Indecopi */}
                    <Link href="/libro-de-reclamaciones" className="shrink-0">
                        <Image src="/images/libro-reclamaciones-aviso.png" alt="Aviso de Libro de Reclamaciones" width={145} height={58} className="h-auto w-28" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
