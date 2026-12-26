# Ilo Nature

Sitio web para **Ilo Nature**, marca ficticia de cosmética natural artesanal de Ilo (Moquegua, Perú). Tiene una portada de una página, una ruta independiente `/catalogo/` con el catálogo completo y una ficha de detalle por producto (`/catalogo/<id>/`).

El recorrido de la portada (`/`) es una secuencia vertical:

1. **Portada** (`#portada`): héroe a pantalla completa con la foto del atardecer ileño, titular, llamadas a la acción y sello circular.
2. **Presentación y ubicación** (`#nosotros` y `#ubicacion`): taller, filosofía y mapa ilustrado de Ilo con datos de visita.
3. **Catálogo** (`#catalogo`): carrusel automático de seis productos, sin flechas, con pestañas numeradas, barra de progreso y botón de pausa.
4. **Cierre y pie** (`#contacto`): bloque terracota de contacto y pie con wordmark gigante.

La ruta **`/catalogo/`** solo monta cabecera, catálogo completo (menú de filtros a la izquierda y productos con precio y botón de WhatsApp) y pie.

Al hacer clic en cualquier producto —en las tarjetas de `/catalogo/` o en el título de una diapositiva del carrusel de la portada— se abre su **ficha de producto** (`/catalogo/balsamo-de-olivo/`, `/catalogo/jabon-de-sal-marina/`, etc.) con ilustración, descripción, precio, unidades en stock, cómo se prepara y qué se necesita para prepararlo.

> **Aviso importante:** la marca, los seis productos, sus precios, el stock, las recetas (pasos, ingredientes, cantidades y materiales), la dirección, el correo, el Instagram, el número de WhatsApp y el enlace de Google Maps son **datos de ejemplo inventados** para la maqueta. No corresponden a un negocio real ni a fórmulas cosméticas formuladas para producir; sustitúyelos antes de publicar.

## Stack

- [Astro](https://astro.build) 7.5.3 (salida estática, sin framework de interfaz).
- [Lucide](https://lucide.dev) mediante `@lucide/astro` para los iconos.
- Tipografías variables locales con `@fontsource-variable/fraunces` (títulos) y `@fontsource-variable/manrope` (texto).
- TypeScript para los datos y la lógica del carrusel y los filtros; CSS a mano con tokens y variables.
- `sharp` como dependencia de desarrollo (se usó para generar `public/og.jpg`).

## Requisitos

- Node.js **22.23.4 o superior** (probado con 24.22.1).
- pnpm (probado con 11.24.0).

## Puesta en marcha

```bash
pnpm install      # instala dependencias
pnpm dev          # servidor de desarrollo en http://localhost:4321
pnpm build        # genera el sitio estático en dist/
pnpm preview      # sirve dist/ en local
pnpm check        # comprobación de tipos y plantillas de Astro
```

`pnpm dev` y `pnpm start` son equivalentes. El sitio se sirve en `http://localhost:4321`.

## Estructura

```text
ILONATURE/
├─ astro.config.mjs          # site y opciones de Astro
├─ package.json
├─ pnpm-workspace.yaml       # generado por pnpm (no hace falta editarlo)
├─ public/
│  ├─ favicon.svg
│  ├─ og.jpg                 # imagen para redes (1200×630)
│  └─ images/
│     ├─ hero-atardecer.webp
│     ├─ ilo-puerto.webp
│     └─ olivo-aceite.webp
└─ src/
   ├─ pages/
   │  ├─ index.astro         # portada: compone los componentes en orden
   │  ├─ catalogo.astro      # ruta /catalogo/: cabecera + catálogo completo + pie
   │  └─ catalogo/[id].astro # ficha de cada producto (/catalogo/<id>/) generada desde products
   ├─ layouts/Layout.astro   # cabecera del documento, fuentes, metas OG/Twitter
   ├─ components/
   │  ├─ Header.astro        # cabecera fija, menú móvil y prop `home`
   │  ├─ Hero.astro          # portada
   │  ├─ Marquee.astro       # cinta de palabras clave
   │  ├─ About.astro         # presentación de la marca
   │  ├─ Location.astro      # ubicación y mapa ilustrado
   │  ├─ MapArt.astro        # ilustración SVG del mapa
   │  ├─ Catalog.astro       # carrusel de productos (portada)
   │  ├─ CatalogList.astro   # catálogo completo: filtros + productos + WhatsApp
   │  ├─ ProductArt.astro    # ilustraciones SVG de los productos
   │  ├─ WhatsAppIcon.astro  # glifo de WhatsApp para los botones
   │  ├─ Closing.astro       # bloque de contacto
   │  ├─ Footer.astro        # pie y prop `home`
   │  └─ BrandMark.astro     # logotipo
   ├─ data/products.ts       # productos, stock, recetas, categorías, precios y contacto
   ├─ scripts/main.ts        # cabecera, menú, reveal, carrusel y filtros
   └─ styles/global.css      # tokens, secciones, carrusel, catálogo, detalle y responsive
```

## El carrusel del catálogo

- **Automático y sin flechas:** la pista (`[data-carousel-track]`) se desplaza con `transform`; no hay botones anterior/siguiente. El intervalo se define con `data-duration` en `Catalog.astro` (6000 ms por defecto).
- **Controles:** pestañas numeradas (una por producto) con barra de progreso, y un botón de pausa/reanudar con estado visible (`Pausar` / `Reanudar`).
- **Pausa automática:** al pasar el ratón, al recibir foco de teclado (`:focus-visible`), cuando el carrusel sale del viewport o mientras se arrastra.
- **Arrastre:** con ratón o dedo; un desplazamiento pequeño no cambia de diapositiva, uno grande avanza o retrocede.
- **Teclado:** flechas izquierda/derecha, `Home` y `End` sobre la pista; las pestañas son botones enfocables.
- **Una sola diapositiva activa a la vez:** las diapositivas son `role="group"` con `aria-label` («1 de 6: …») y la pestaña activa expone `aria-current`.
- **Movimiento reducido:** con `prefers-reduced-motion` no hay autoplay, transiciones ni animaciones; el botón de pausa se oculta y el estado indica «Recorrido manual».
- **Sin JavaScript:** el carrusel sigue siendo usable como tira horizontal con `scroll-snap`; se ocultan pestañas, botón, estado y la pista de arrastre.
- **En móvil:** las pestañas muestran solo el número; al pulsar una, la página se desplaza para dejar visible el inicio de la diapositiva.
- **Enlace al catálogo completo:** en la cabecera de la sección hay un enlace «Ver catálogo completo» hacia `/catalogo/`.
- **Título de cada producto:** el nombre de la diapositiva activa es un enlace a su ficha (`/catalogo/<id>/`). Al ser un enlace, no inicia el arrastre, así que se puede pulsar sin mover el carrusel; el resto de la diapositiva sigue sirviendo para arrastrar.

## El catálogo completo (`/catalogo/`)

- **Solo cabecera, catálogo y pie:** la página usa `Layout`, `Header` (con `solid` y `home="/"`), `CatalogList` dentro de `<main>` y `Footer` (con `home="/"`). No incluye héroe, presentación, ubicación ni cierre. La cabecera va siempre sólida y los enlaces internos apuntan a `/#portada`, `/#nosotros`, etc.
- **Cómo se llega:** el enlace «Catálogo» de la cabecera, el menú móvil y el pie apuntan a `/catalogo/`; el enlace «Ver catálogo completo» de la portada también.
- **Menú lateral de filtros:** a la izquierda en escritorio (fijo bajo la cabecera al hacer scroll) y encima de los productos en pantallas de hasta 1020 px. Contiene:
  - **Buscar por nombre:** campo de texto; ignora mayúsculas y tildes (`muña` encuentra «Muña»).
  - **Ordenar por precio:** «Menor a mayor» y «Mayor a menor».
  - **Orden alfabético:** «A → Z» y «Z → A» (orden español, sin distinguir tildes).
  - **Categoría:** casillas multiselección con el número de productos de cada una; sin ninguna marcada se ven todas.
  - **Limpiar filtros:** restablece búsqueda, orden, categorías y el orden original.
- **Productos:** cada tarjeta muestra ilustración, etiqueta, categoría, nombre, reivindicación, descripción, ingredientes clave, precio en soles, formato y un botón **«Pedir por WhatsApp»** que abre `wa.me` en una pestaña nueva con un mensaje que ya incluye producto, formato y precio. La tarjeta de ayuda del menú lateral tiene otro botón de WhatsApp con consulta general.
- **Tarjetas clicables:** toda la tarjeta es un enlace a la ficha del producto (`/catalogo/<id>/`). El nombre es el enlace real (accesible con teclado) y una capa `::after` lo extiende sobre la tarjeta; el botón de WhatsApp queda por encima, así que pedir no abre la ficha. Con foco de teclado se marca la tarjeta completa.
- **Resultados:** contador accesible (`aria-live`) del tipo «2 de 6 productos», estado vacío con botón para limpiar filtros y foco de vuelta en la búsqueda.
- **Teclado y lector de pantalla:** controles nativos (radios, casillas, botones) con foco visible; las tarjetas ocultas usan `hidden`, por lo que no reciben foco.
- **Sin JavaScript:** el menú lateral se oculta, se muestra un aviso y quedan visibles los seis productos con sus precios y botones de WhatsApp.
- **Movimiento reducido:** sin transiciones ni animaciones; los filtros siguen funcionando.

## La ficha de producto (`/catalogo/<id>/`)

- **Rutas estáticas:** `src/pages/catalogo/[id].astro` usa `getStaticPaths()` sobre `products`, así que se genera una página por producto (`/catalogo/balsamo-de-olivo/`, `/catalogo/jabon-de-sal-marina/`, `/catalogo/aceite-corporal-de-olivo/`, `/catalogo/crema-de-manos-de-algarrobo/`, `/catalogo/bruma-facial-de-muna/` y `/catalogo/exfoliante-de-sal-y-coco/`). Al añadir o quitar productos del array, las fichas se generan o desaparecen solas.
- **Solo cabecera, ficha y pie:** reutiliza `Header` (sólido, con «Catálogo» activo) y `Footer`; no hay héroe ni otras secciones de la portada. La miga de pan («← Catálogo / Producto») y el botón «Volver al catálogo» llevan a `/catalogo/`.
- **Tarjeta principal:** a la izquierda la ilustración grande del producto (con su número y etiqueta); a la derecha la categoría, el nombre (`h1`), la reivindicación, la descripción, los ingredientes clave, el precio en soles con el formato, el **stock** («14 unidades disponibles en stock», en verde; si `stock` es `0` se muestra «Agotado por ahora» en terracota), el botón **«Pedir por WhatsApp»** con el mismo mensaje de producto, formato y precio que en el catálogo, el botón «Volver al catálogo» y una nota de envíos.
- **Cómo se prepara:** resumen del proceso, tamaño del lote de ejemplo y lista ordenada y numerada de pasos.
- **Qué se necesita para prepararlo:** panel oscuro con dos grupos, **Ingredientes** (con cantidades para el lote) y **Materiales y utensilios**, más una nota que recuerda que la receta es de ejemplo.
- **Título y metadatos:** `<title>` «Producto — Precio | Ilo Nature», `meta description` con la descripción del producto y las mismas fuentes, estilos y scripts que el resto del sitio.
- **Responsive:** dos columnas en escritorio (ilustración + información y preparación + necesidades); a partir de 1000 px pasa a una columna con la ilustración arriba; en móvil los botones se apilan a ancho completo.
- **Sin JavaScript:** todo el contenido de la ficha queda visible y los enlaces funcionan.

## Cómo editar el contenido

### Productos y contacto

Todo el contenido editable está en `src/data/products.ts`:

- `products`: array de 6 productos. Campos: `id` (define la URL de la ficha: `/catalogo/<id>/`; usa minúsculas, sin tildes ni espacios), `index` (número visible «01»…), `name`, `shortName` (etiqueta corta de la pestaña), `category` (la parte anterior a «·» define la categoría del filtro, p. ej. «Rostro» en «Rostro · Labios»), `labelLines` (las dos líneas que se imprimen en la etiqueta de la ilustración), `claim`, `description`, `ingredients`, `price` (texto «S/ 29»; de aquí se lee el número para ordenar por precio), `size`, `variant`, `badge`, `background` (gradiente del panel visual), `overlay` (`light` o `dark`), `stock` (número entero de unidades disponibles) y los objetos `preparation` y `needs` de la ficha:
  - `preparation`: `summary` (resumen del proceso), `batch` (tamaño del lote de ejemplo, p. ej. «Lote de 20 tubos de 4,5 g») y `steps`, un array de pasos con `title` y `detail`.
  - `needs`: `ingredients` (array de textos con ingrediente y cantidad, p. ej. «Cera de abeja · 12 g») y `materials` (array de utensilios y materiales).
- **Stock:** cambia `stock` en cada producto para actualizar cuántas unidades hay disponibles; la ficha muestra «N unidades disponibles en stock» (o «Agotado por ahora» si es `0`). El stock es informativo: el botón de WhatsApp sigue disponible para consultar reposición.
- **Recetas:** edita `preparation` y `needs` para cambiar los pasos o lo que se necesita en cada producto. Son datos de ejemplo para la maqueta; no son fórmulas cosméticas listas para producir.
- `contact`: `email`, `address`, `instagram`, `instagramHandle`, `mapsUrl` y `whatsappNumber` alimentan la cabecera, la ubicación, el cierre, el pie y los botones de WhatsApp. `hours` queda como referencia, porque el horario visible se edita en `src/components/Location.astro`.
- **Número de WhatsApp:** `whatsappNumber` es un placeholder (`51999888777`, es decir +51 999 888 777). Cámbialo por el número real en formato internacional, sin «+», espacios ni guiones. El helper `whatsappLink(mensaje)` construye todos los enlaces `https://wa.me/...`.

Para **añadir o quitar un producto** solo hay que editar el array `products` (y, si la variante es nueva, añadirla a `ProductVariant` y su ilustración en `src/components/ProductArt.astro`). El carrusel de la portada, las tarjetas de `/catalogo/`, la ficha de detalle, las cuentas por categoría y los filtros se generan solos a partir del array. La categoría del filtro se crea automáticamente con el texto que va antes de «·» en `category`. Si un producto no debe llevar etiqueta, omite `badge`.

### Estilos y marca

- Los colores, fuentes, ancho máximo y tiempos de easing son variables CSS en `:root` dentro de `src/styles/global.css` (paleta arena, bosque, olivo, terracota y sol).
- Para cambiar las tipografías, edita las importaciones en `src/layouts/Layout.astro` y las variables `--font-display` / `--font-sans`.
- El dominio canónico para las metas Open Graph/Twitter y la etiqueta `canonical` está en `site` dentro de `astro.config.mjs` (`https://ilonature.pe` es también un valor de ejemplo).
- Para cambiar la imagen de redes, sustituye `public/og.jpg` (1200×630) y actualiza las dimensiones si varían en `Layout.astro`.
- El texto del héroe, la presentación, el cierre y el pie está directamente en sus componentes dentro de `src/components/`.
- Los estilos del catálogo completo (menú lateral, filtros, tarjetas y botón de WhatsApp) están en el bloque «9b. Página de catálogo completa» de `src/styles/global.css`; los datos que necesite la lógica (nombre, precio numérico, categoría) se imprimen como atributos `data-*` en `CatalogList.astro`.
- Los estilos de la ficha de producto están en el bloque «9c. Detalle de producto» de `src/styles/global.css`; la plantilla y el orden de sus secciones están en `src/pages/catalogo/[id].astro`.
- **Cabecera y pie reutilizables:** `Header.astro` y `Footer.astro` aceptan la prop `home`. En la portada vale `''` (enlaces `#portada`, `#nosotros`…) y en `/catalogo/` se pasa `home="/"` (enlaces `/#portada`, etc.). El enlace «Catálogo» siempre apunta a `/catalogo/` y `Header` acepta `current` para marcar la sección activa y `solid` para forzar la cabecera sólida.

## Accesibilidad y rendimiento

- HTML semántico con `main`, secciones etiquetadas y enlace «Saltar al contenido» (también en `/catalogo/`).
- Contraste cuidado sobre fondos claros y oscuros; foco visible en todos los controles. El botón de WhatsApp usa verde oscuro con texto claro para mantener contraste AA.
- En `/catalogo/`, filtros nativos operables con teclado, contador de resultados `aria-live` y estado vacío con acción para limpiar.
- En la ficha de producto: `h1` con el nombre, miga de pan con `aria-current`, pasos en lista ordenada, iconos decorativos ocultos a lectores de pantalla y foco visible en enlaces y botones. Las tarjetas del catálogo y los títulos del carrusel son enlaces reales.
- `prefers-reduced-motion` respetado en animaciones, carrusel, catálogo y ficha.
- Funcionamiento básico sin JavaScript: carrusel deslizable en la portada, catálogo completo visible en `/catalogo/` y ficha completa en `/catalogo/<id>/`.
- Imágenes en WebP con `loading="lazy"` salvo el héroe; fuentes autoalojadas con `font-display: swap` mediante Fontsource.

## Créditos

- **Fotografías:** portada desde [Unsplash](https://unsplash.com) (`photo-1473116763249-2faaef81ccda`); aceite de oliva desde [Unsplash](https://unsplash.com) (`photo-1474979266404-7eaacbcd87c5`); puerto de Ilo desde [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Puerto_de_Ilo.jpg), obra del Ministerio de la Producción (dominio público).
- **Ilustraciones:** las seis piezas del catálogo, el mapa y el logotipo son SVG propios incluidos en los componentes.
- **Iconos:** [Lucide](https://lucide.dev), licencia ISC; el glifo de WhatsApp de `WhatsAppIcon.astro` está basado en [Simple Icons](https://simpleicons.org) (CC0).
- **Tipografías:** Fraunces y Manrope, licencia SIL Open Font License 1.1, distribuidas por Fontsource.
# IloNature
