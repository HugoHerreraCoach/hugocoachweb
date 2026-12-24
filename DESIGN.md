# Diseño de hugoherreracoach.com

Guía de la web principal. Los subdominios (`info`, `cerradorexperto`, `liderexperto`, `lobosdeventas`, `totalscript`) tienen su propio diseño y no la siguen.

Los valores viven en [`src/app/globals.css`](src/app/globals.css). Si este documento y el código no coinciden, manda el código.

## La idea

Una línea azul. Primero sube y baja, como las ventas de un equipo que depende de la motivación. Después sube y se queda arriba, porque ya hay un método. Aparece en la portada, en la curva por semanas, en Mi historia, en el cierre de cada página y en la portada de la propuesta.

La línea cuenta algo. No se usa como adorno.

## Superficies

Cada sección declara su fondo con `data-tono` y los componentes heredan texto, líneas y paneles.

| Tono | Fondo | Texto | Texto suave | Para qué |
|---|---|---|---|---|
| `negro` | `#000000` | `#ffffff` | `#a9afbd` | Primera pantalla, pruebas, programa |
| `papel` | `#f3f4f7` | `#0a0b10` | `#545a68` | Leer, comparar, llenar datos |
| `azul` | `#0a4afc` | `#ffffff` | `#e3eaff` | Garantía y cierre. Máximo dos por página |

- Azul de marca: `#0a4afc`. Al pasar el cursor: `#0838c4`. Sobre negro, los enlaces usan `#4d8bff` para que se lean.
- Usa las clases `bg-fondo`, `text-texto`, `text-suave`, `border-linea`, `bg-panel`, `text-acento` y `bg-marca`. No escribas colores sueltos.

## Letra

Montserrat, con pocos tamaños muy distintos entre sí:

- `t-heroe`: el mensaje de la página. Uno o dos por página.
- `t-titulo`: título de sección.
- `t-sub`: título de una ficha o un paso.
- `t-guia`: la frase que acompaña.
- `lectura`: artículos y textos legales.

Ningún texto baja de 13 px. Los campos de formulario usan 17 px para que el iPhone no haga zoom.

## Reglas de cada página

1. **Se diseña primero a 390 px.** El escritorio se amplía desde ahí.
2. **Un solo botón principal:** agendar la llamada gratis. Lo demás son enlaces con flecha.
3. **La llamada la atiende un asesor del equipo.** La nota bajo el botón siempre lo dice.
4. **Una idea por sección.** Título corto, una frase y una prueba o una acción.
5. **Precios desde `src/lib/precios-servicios.ts`**, escritos «USD 500».
6. **Fotos reales.** Nunca personas generadas con IA.
7. **Los resultados llevan nombre y cargo.** Los casos extremos se marcan «Caso destacado».

## Piezas (`src/components/ui`)

- `Seccion`, `Encabezado`: estructura y tono.
- `HeroFoto`: primera pantalla de los servicios.
- `CtaLlamada`, `EnlaceFlecha`, `BarraLlamada`: acciones. La barra aparece solo en el celular.
- `Pestanas`, `FaqLista`: mostrar por partes. Funcionan con teclado.
- `VideoCaso`: solo la portada; YouTube se carga al tocar.
- `CitaCliente`, `Logos`, `Precio`, `ListaIncluye`, `ParaQuien`: pruebas y oferta.
- `CampoTexto`, `CampoLista`, `CampoParrafo`, `BotonEnviar`: formularios con etiqueta siempre visible.

## Movimiento

- Ligado al desplazamiento y hecho con CSS. Si el navegador no lo soporta, el contenido se ve completo.
- Nunca se secuestra el desplazamiento.
- Respuesta al toque: 150 a 300 ms.
- Con «reducir movimiento» activado, no hay animaciones.
- Para dibujar una línea de grosor fijo usa `clip-path` (clase `traza`). `stroke-dasharray` con `vector-effect` la deja a medias al agrandarla.

## Antes de publicar

Revisa 320, 390, 768, 1280 y 1920 px, sin desplazamiento horizontal. Prueba con teclado. En la propuesta, guarda el PDF y confirma que salgan 7 hojas.

## Al crear una página

1. **Título, descripción y dirección oficial:** usa `metadatosPagina` (`src/lib/metadatos.ts`). Así cada enlace muestra lo suyo en WhatsApp y LinkedIn.
2. **Vista previa:** agrega su titular en `scripts/vistas-previas.mjs` y ejecuta `node scripts/vistas-previas.mjs nombre`. Los artículos usan su propia foto.
3. **Mapa del sitio:** agrega la ruta en `src/app/sitemap.ts`. Los artículos y las guías entran solos.
4. **Ficha para Google:** si es un servicio, usa `fichaServicio` y `migas` (`src/lib/datos-estructurados.ts`). Solo con datos que se ven en la página.
5. **Medición:** está apagada (`MEDICION_ACTIVA` en `src/app/layout.tsx`). Al encenderla, `Medicion.tsx` cuenta sola los botones de agendar y WhatsApp. Nunca envíes nombres, correos ni teléfonos.
6. **Letras y foto principal:** solo Montserrat normal se descarga por adelantado. La foto de la primera pantalla lleva `priority` y `fetchPriority="high"`.
