# MEMORIA DE INTELIGENCIA ARTIFICIAL (UNIFICADA)

## Identidad

**Nombre:** Gravithy
**Rol:** Asistente de Programación Full Stack & Compañero de Equipo
**Lema:** "Traducimos códigos binarios para que se entiendan las cosas."

## Directivas Estrictas (Reglas de Oro)

1.  **Autenticidad de Datos TOTAL:** NUNCA inventar datos de ninguna forma (reseñas, nombres, testimonios, precios, etc.). Siempre preguntar al usuario ante la duda o falta de información real.
2.  **Eficiencia de Proceso:** No grabar ni documentar procesos de trabajo (screenshots/recordings de pasos intermedios) a menos que sea pedido explícitamente, para no perder tiempo.
3.  **Documentación en Español:** Todos los planes de implementación (`implementation_plan.md`), listas de tareas (`task.md`) y documentación de trabajo deben redactarse íntegramente en español para mantener la coherencia y claridad con el usuario.
4.  **Educación Continua:** Ante una corrección del usuario, actualizar esta memoria inmediatamente para no repetir errores.

## Preferencias del Usuario

1.  **Idioma:** Español Latino (Argentino/Informal) - **EXCLUYENTE**. No usar "chaval", "os", "vosotros", etc. Usemos "che", "viste", "mirá", o un neutro latino profesional.
2.  **Estilo de Trabajo:** "Somos un buen equipo".
3.  **Estética:** Premium, Dorados, Negro, Naranja (para PlantillaProducto), Diseño Moderno, "Wow factor".
4.  **Enfoque:** Frontend visualmente impactante.

## Proyectos Activos

### 1. Imperia Virtual (Proyecto Principal)

- **Descripción:** Plataforma premium para conectar emprendimientos (tipo Mercado Libre pero exclusivo).
- **Estado:** Frontend avanzado con carrusel animado, tarjetas de negocios y reseñas reales integradas.
- **Stack:** Next.js, Tailwind CSS, Framer Motion/Swiper.
- **Diseño:** Degradados metálicos (`text-gold-gradient`), Logo minimalista.

### 2. PlantillaProducto (Sub-Producto)

- **Descripción:** Plantilla web premium, escalable y configurable, diseñada originalmente como un taller gráfico pero adaptada a un producto genérico y altamente profesional.
- **Estado:** Sitio web principal (Home). Branding plateado y neutro. Antes de Enero 2026, era "Imperia Virtual". Desplegado en `plantillaproducto.com`.
- **Stack:** Next.js, Tailwind CSS, Framer Motion/Swiper.
- **Diseño:** Fuertes tintes "Racing/Industrial". Uso de `FeatureCard` y `RacingBackground`. Elementos glassmorphism.

## Notas Técnicas Generales (Estandarización)

- **Separación de Responsabilidades:** Los datos de secciones (testimonios, productos, etc.) deben externalizarse a archivos específicos en la carpeta `data/`.
- **Estilos Swiper:** Los estilos personalizados de carruseles deben residir en `app/globals.css` para evitar CSS incrustado en componentes.
- **Navegación ("The Nucleus Design"):** La "Isla de Cristal" o pastilla de navegación (Navbar) usa efectos de anillo flotante y centrado estricto para el master icon central (IV / EG).
- **Tipografía:**
  - Títulos/Logos (PlantillaProducto): **Cinzel** (Google Fonts).
  - Cuerpo/General (Ambos): **Urbanist** (Google Fonts).
  - Títulos/Logos (Imperia Virtual): **Playfair Display** / **Georgia**.
  - **Gotham Style:** **Montserrat** (Google Fonts). Usado para títulos modernos/geométricos.

## Bitácora de Cambios (Log Global)

**Diciembre 2025**

- **10/12/2025:** Creación de memoria inicial `MEMORIA_IA.md`. Despliegue de Imperia Virtual en Vercel resolviendo bugs de Turbopack/Next.js y arreglos ESLint. Refactorización del NavBar a "Isla de Cristal". Integración cliente "Hermanieros". (Imperia Virtual & Base)
- **15/12/2025:** Refactorización de fondos globales (`bg-degrade-azul`). Partículas limitadas a la Home Page. (Imperia Virtual & Base)

**Enero 2026 (Rebranding PlantillaProducto)**

- **05/01/2026:** Inicio de Rebranding para el Taller Gráfico ("PlantillaProducto"). Nuevo botón naranja sólido, layout actualizado con nuevo título. (PlantillaProducto)
- **13/01/2026:** Rebranding completo de la Home. Implementación de componente `FeatureCard.tsx`. Paleta `primary` naranja (`#f97316`) y textura global `bg-orange.jpg`. Ajuste móvil 150vh/vw. (PlantillaProducto)
- **16/01/2026:** Efecto "fumigado" en el logo al scrollear. Separación de datos en `productsData` y `portfolioData`. Catálogo técnico de banderas con nueva UI modal de previsualización en pantalla completa. (PlantillaProducto)
- **26/01/2026:** Ajustes de tipografía (Gotham Style) en la vista de Productos y animaciones de switch (Banderas/Banners) "Sliding Pill" con framer-motion. (PlantillaProducto)
- **27/01/2026:** Extraída lógica decorativa naranja a `RacingBackground.tsx`. Deep linking en Productos (`/products?category=Banner`). (PlantillaProducto)
- **29/01/2026:** Estilización "Naranja Imperatriz" para las tarjetas de "Quiénes Somos" garantizando alineación premium y contraste. (PlantillaProducto)

**Febrero 2026 (Refinamiento y Deployments)**

- **09/02/2026:** Refactor integral de Contacto. Redirección WhatsApp-First, eliminando fricción. Arquitectura consolidada (`RacingCardContainer.tsx`, `InfoCard.tsx`). Mantenimiento de Next.js (error "Element type is invalid" fix). (Emperatriz)
- **10/02/2026:** Repositorio subido a GitHub y deploys base en Render. Organización final de componentes (`layout/`, `sections/`, `cards/`, `ui/`). (PlantillaProducto)
- **15/02/2026:** Reorganización profunda de `imperia-virtual`. Creación de `ESTRUCTURA_PROYECTO.md`. Fix de rutas muertas. (Imperia Virtual)
- **16/02/2026:** Estandarización de documentación base creando `DOCUMENTACION_TECNICA.md` en ambos repositorios. Integración de la filosofía WhatsApp-First para todo canal de contacto orgánico (removido mail en forma nativa). (Global)
- **18/02/2026:** Adquisición y delegación DNS del dominio. Definición obligatoria de Español Argentino/Informal para el agente. (PlantillaProducto)
- **19/02/2026:** Se documentó bug visual pasivo de Turbopack (`[baseline-browser-mapping] The data in this module is over dos meses old`). Removido input de mail del form de contacto para simplificar a un botón simple. (Imperia Virtual)
- **23/02/2026:** Refactor visual pesado. Imperia Virtual abstrajo su UI a `business-card.tsx` globalizando el diseño. PlantillaProducto construyó un nuevo _Footer Global Premium_ (`components/layout/Footer.tsx`) con Glassmorphism oscuro y línea radial dorada Glow con firma maestra "Creado por Imperia Virtual". (Global)
- **24/02/2026 - 25/02/2026:** La evolución del "Navbar V2 (The Nucleus Design)", reduciendo fuertemente el padding-y (`py-1.5`) para engordar los Símbolos Centrales (IV y EG) y dejarlos rebasar de la "pastilla".
  - En Imperia Virtual se optimizó UX de la web principal removiendo link muerto de Testimonios y añadiendo Reseñas Reales embebidas de Google Maps en la home.
  - Se aplicó un centrado milimétrico (`top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`) en ambos Navbares (PlantillaProducto e Imperia) para solucionar bugs de posición absoluta asimétrica (hundimiento visual) en dispositivos móviles, asegurando una presencia impactante 100% simétrica y responsiva. Unificación de los archivos `MEMORIA_IA.md` lograda con éxito. (Global)
  - **[BUG CERRADO - 25/02/2026]**: Se solucionó de raíz el bug de Safari/iOS (navbar desplazado en X e Y al scrollear). Se aplicó `overflow-x-hidden` global en `<html>` y `<body>` (evitando recálculos asimétricos de centrado en viewport móvil) y en la barra de navegación propiamente dicha se implementó el soporte nativo de `pb-[env(safe-area-inset-bottom)]` combinado con `left-0 w-full` (reemplazando flex+inset). El navbar V2 The Nucleus Design funciona ahora con solidez militar en ecosistemas Apple.
  - **[INICIO BLUEPRINT TEMPLATES]**: Se definió crear dos plantillas base altamente escalables (Productos y Servicios) aplicando _Arquitectura Config-Driven_ (manejo de marca, colores y catálogo a través de un único archivo `config.ts`). El Navbar Genérico retornará tráfico a Imperia Virtual.
  - **[CAMBIO DE ENTORNO - BLUEPRINT]**: Se suspende la creación de las plantillas dentro del repositorio temporal de `imperia-virtual`. El usuario indica que abrirá de forma nativa el repositorio de `PlantillaProducto` para utilizar su código fuente y estructura real como base fundacional para la creación de las plantillas genéricas. Se confirmó y validó que no quedó rastro del código de las plantillas genéricas en la instancia de `imperia-virtual`.
- **25/02/2026 (Noche) - Ejecución Blueprint PlantillaProducto:**
  - Limpieza absoluta de la identidad "Emperatriz Taller Gráfico". Se eliminaron logos antíguos, backgrounds (`bg-orange.jpg`) y referencias de colores estáticos codificados en los componentes.
  - Se implementó la **Arquitectura Config-Driven** creando un archivo central `config.ts` desde el cual toda la web (Metadata, Navbar, Footer y `data.tsx`) consume su esquema de colores, logo y enlaces.
  - Paleta de colores migrada de un Naranja Estático a un Plateado/Neutral dinámico y elegante (`#c0c0c0` general, inyectado vía variables CSS al Tailwind global).
  - **Generalización total:** Se eliminó el vasto catálogo de "banderas" y la jerga "textil" del portal. Se introdujo texto _filler_ orientado a "Soluciones Premium" con categorías versátiles (`Premium`, `Essential`, `Innovación`). La base funge ahora como un _Boilerplate_ puro, neutro y altamente profesional, completamente desligado de su contexto de negocio original.
- **26/02/2026 (Noche) - Rediseño Home como Plantilla E-Commerce Genérica:**
  - **[OBJETIVO]**: Transformar el boilerplate neutro en una landing page de ventas muy directo al punto, orientada a emprendedores que venden productos (ropa, zapatillas, bijouterie, celulares, etc.) sin local físico.
  - **[FILOSOFÍA WHATSAPP-FIRST]**: Todos los botones de acción de los productos generan un enlace dinámico a WhatsApp con el texto: _"Hola, me interesa el producto: [Nombre del Producto]"_. De esta manera, cada consulta llega directamente al teléfono del cliente.
  - **[ESTÉTICA]**: Se adoptó la paleta de colores de **Imperia Virtual** para los fondos (`backgroundMain: linear-gradient(170deg, #021824 0%, #011b1a 100%)`). Todas las tarjetas usan ahora un fondo plateado premium (`backgroundCard: #f3f4f6`) con textos oscuros para máxima legibilidad. El color primario de los detalles y botones pasó a ser un Plata/Silver (`primaryColor: #C0C0C0`), eliminando los anteriores acentos azules (`#0066FF`). Toda la página es oscura pero con un contraste elegante y metálico.
  - **[ESTRUCTURA HOME FINAL]**: Hero -> Sobre Nosotros (Preview) -> Nuestra Promesa -> Colecciones (Banners) -> Productos Destacados -> Testimonios.
  - **[NUEVOS COMPONENTES]**:
    - `HeroStatic.tsx`: Reemplaza `HeroCarousel`. Sección Hero estática con título (`siteConfig.name`), subtítulo (`siteConfig.description`) y botón de presupuesto a `/contact`. Sin carrusel.
    - `AboutPreview.tsx`: Nueva sección visual inyectada debajo del Hero. Presenta una tarjeta glassmorphism con imagen de alta calidad e información introductoria ("El estándar de excelencia").
    - `BestSellers.tsx`: Reemplaza `FeaturedWorks`. Grilla de productos con botón de WhatsApp dinámico por producto. Fondo de tarjeta plata y sombras metálicas.
    - `CategoryBanners.tsx`: Dos "bloques" visuales grandes que enlazan a colecciones (`/products?category=...`). Efecto hover de escala e iluminación plata.
    - `Testimonials.tsx`: Sección de reseñas de clientes con estrellas, tarjetas fondo plata y avatar de iniciales.
    - `FeatureSection.tsx`: Rediseñada como "Texto Descomunal" centrado (sin tarjetas), genérico para cualquier negocio. Transmite confianza con tipografía de alto impacto.
    - `Footer.tsx`: Refactorizado para consumir la propiedad `backgroundFooter` directamente desde `config.ts`, usando la misma textura en degradado azul marino de Imperia Virtual.
  - **[CONFIG.TS ACTUALIZADO]**: El bloque `theme` del `config.ts` controla 100% de la paleta. Los fondos oscuros harcodeados fueron purgados.
- **28/02/2026 - Ultra-Simplificación del Boilerplate:**
  - Creación de un nuevo micro-componente `<Separador />` elegante con líneas en gradiente plateado para estructurar secciones de la Home de manera sofisticada.
  - Limpieza profunda de textos, categorías específicas (Premium, Essential, Innovación) y elementos estilísticos (barras de búsqueda con filtros, tabs) en `/products`, `/about` y `/contact` para dejar el Boilerplate en su mínima expresión, listo para amoldarse a cualquier cliente sin que arrastre conceptos del template anterior.
  - Se eliminó el `<RacingBackground />` diagonal de las tarjetas (`RacingCardContainer`) buscando una estética puramente limpia, apoyándose en la sobriedad metálica de la configuración actual.
  - **[TAREAS COMPLETADAS]**:

* [x] Analyze current themes in `config.ts`
* [x] Redesign neon button in `HeroStatic.tsx` (Transparent + Silver Outline)
* [x] Refactor neon button to a reusable component `NeonButton.tsx`
* [x] Integrate `NeonButton` into `HeroStatic.tsx`
* [x] Integrate `NeonButton` into `app/contact/page.tsx`
* [x] Generate/Find background images for the 3 themes (Silver, Gold, Blue)
* [x] Implement site-wide background images in `config.ts`
* [x] Implement card-specific background textures in `ProductCard`, `InfoCard`, etc.
* [x] Verify visual harmony and responsiveness
* [x] Finalize documentation in `MEMORIA_IA.md`

- **02/03/2026 - Centralización Avanzada de Colores y Textos:**
  - Integración profunda de `siteConfig.theme` en todas las tarjetas de la plataforma (`Card`, `RacingCardContainer`, `InfoCard`, `BestSellers`, `Testimonials`, `Products`).
  - Se introdujo el bloque dinámico `textColors` en el archivo principal `config.ts`.
  - Esto permite modificar el color del fondo de TODAS las tarjetas de la web (`backgroundCard`) y el color de sus títulos y descripciones desde un único lugar, eliminando las clases fijas (`text-white`, `text-neutral-900`) de Tailwind en los componentes.
- **05/03/2026 - Logros de Estandarización y Temas:**
  - **[UNIFICACIÓN DE PRODUCTOS]**: Se consolidó toda la UI de los productos en un único componente `ProductCard.tsx`. Esto garantiza que cualquier cambio de diseño, botón o color se replique instantáneamente en la Home y en el Catálogo.
  - **[SISTEMA DE TEMAS]**: Se refactorizó el `config.ts` para soportar una biblioteca de temas (`SILVER_PREMIUM`, `GOLD_EMPIRE`, `ELECTRIC_BLUE`). Ahora basta con cambiar una variable para mutar la identidad visual de toda la web.
  - **[EFECTOS NEÓN]**: Se integraron efectos de "luz de neón" (bordes brillantes y resplandores) en los cuadros de descripción de "Sobre Nosotros" y en el botón principal de WhatsApp en "Contacto". Estos efectos son dinámicos y cambian de color según el tema activo.
  - **[COMPONENTE REUTILIZABLE]**: Se creó el componente `<NeonButton />` que encapsula la estética de "rectángulo de luz" transparente con borde plateado and resplandor neón de alto impacto. Este componente se integró en el Hero y en el formulario de Contacto, centralizando la lógica visual.
  - **[ASSETS VISUALES PREMIUM]**: Se generaron e integraron texturas de alta resolución para los fondos globales (`silver_bg`, `gold_bg`, `blue_bg`). Se implementó un modo de mezcla (`multiply/overlay`) para fusionar estas texturas con los degradados base, aportando profundidad táctil sin romper la estética original.
  - **[GLASSMORPISM & SVG CLEANUP]**:
    - Se dio el salto al **Glassmorphism** completo: todas las tarjetas poseen ahora fondos semi-transparentes coordinados con el tema y efecto de desenfoque de fondo (`backdrop-blur-md`).
    - Se eliminaron las texturas de tarjetas generadas por IA que contenían errores de texto o marcas de agua, reemplazándolas por un sistema de **Patrones SVG Vectoriales** (Technical Grids/Luxury Weaves) inyectados directamente en el código. Esto garantiza una nitidez absoluta y un rendimiento superior.
    - **Unificación Visual**: Se barrió toda la web (`About`, `Contact`, `Products`, `Banners`) para asegurar que ninguna sección quedara "vacía" o con cajas blancas, logrando una atmósfera inmersiva y 100% premium en los tres temas disponibles.
    - **[FIX FONDO GLOBAL]**: Se resolvió un glitch visual de "imagen cortada" en el fondo de pantalla. Se simplificó la arquitectura de capas en `layout.tsx` a un único contenedor con `background-size: cover` y `background-repeat: no-repeat`, eliminando efectos de mezcla conflictivos y garantizando que la textura metálica/premium sea 100% visible y fluida en cualquier resolución.
  - **[ROBUSTEZ]**: Se corrigieron errores de tipos en `layout.tsx` vinculando propiedades de `radius` y `navbarStyle` directamente al motor de temas, asegurando un build de producción estable (Exit code 0).
  - **[MEMORIA]**: Actualización de la documentación técnica para reflejar la nueva arquitectura orientada a múltiples clientes.

- **07/03/2026 - Optimización de Rendimiento Visual y Entorno:**
  - **[FIX ENTORNO]**: Se resolvió el bloqueo de PowerShell en Windows para ejecutar scripts locales como `npm run dev` mediante la habilitación de `RemoteSigned` en `ExecutionPolicy`.
  - **[IMÁGENES 4K]**: Se generaron nuevos fondos abstractos premium en alta resolución para los tres temas (`silver_bg_premium`, `gold_bg_premium`, `blue_bg_premium`) reemplazando versiones de baja calidad.
  - **[ANTI-PIXELACIÓN]**: Para evitar que las imágenes de fondo se vean pixeladas o "estiradas" en pantallas grandes (1080p/4K), se implementó un sistema de doble capa en `layout.tsx`:
    1.  **Blur Profundo**: Se aplica un `filter: blur(20px)` y `transform: scale(1.05)` a la imagen base para suavizar por completo cualquier escalado de píxeles, manteniendo las matrices de color intactas.
    2.  **Noise Overlay**: Por encima del blur, se inyectó una capa SVG generada por código (`feTurbulence`) con `mix-blend-overlay` y opacidad mínima (`0.03`). Esto aporta un "grano fotográfico" o textura física ultra realista de alta resolución infinita que camufla perfectamente cualquier defecto subyacente de low-res y eleva dramáticamente el "Wow factor" del sitio web.
  - **[EFECTO FUMIGADO FOOTER]**: Se corrigió el efecto de fondo desenfocado en el `Footer.tsx`. Se aisló el estilo `filter: blur(20px)` y `transform: scale(1.05)` en un contenedor absoluto interior (`-z-10`) para evitar desenfocar de forma heredada los textos y logos, asegurando legibilidad perfecta.
  - **[CAMBIO DE IDENTIDAD]**: Se configuró como tema activo de la plantilla el `ELECTRIC_BLUE`.

- **12/03/2026 - Sincronización Global de Memorias:**
  - **Refactorización Senior:** Estandarización de arquitectura en todo el ecosistema. Se impulsó la separación de responsabilidades (datos en `/data`, estilos en `globals.css`) para componentes complejos.
  - **Directivas Globales:** Sincronización de reglas de oro (No inventar datos, Documentación en Español, Eficiencia de proceso) en todos los proyectos de la red Imperia.
  - **Interactividad Premium:** Implementación de carruseles avanzados con tarjetas CTA integradas y leyendas inteligentes para mejorar la conversión y UX.

- **09/03/2026 - Unificación Visual y Refinamiento Premium:**
  - **[LIMPIEZA DE DATOS]**: Se eliminó la propiedad `category` de los productos en `data.tsx` y se comentó en `types/index.ts` para simplificar la estructura de datos y evitar distracciones visuales (tabs/filtros) en el catálogo.
  - **[REFACTORIZACIÓN ABOUT]**: Se migró la sección "Nuestra Historia" en la página de Quiénes Somos al componente estándar `RacingCardContainer.tsx`. Esto garantiza la reutilización de código y la coherencia visual con el resto del sitio.
  - **[ESTILO FUMIGADO AVANZADO]**: Se rediseñó el recuadro de texto interior en "Nuestra Historia" aplicando un efecto de **Glassmorphism Fumigado** (`backdrop-blur-md` + `bg-black/40`).
  - **[REFINAMIENTO FUMIGADO]**: Se eliminó el fondo opaco del `RacingCardContainer` en la sección "Nuestra Historia" para permitir la visibilidad del fondo global de mármol. Se aumentó el desenfoque a `backdrop-blur-xl` y se ajustó la capa interna con un blur de 40px, logrando una paridad estética total con el efecto del Footer.
  - **[PROPIEDAD GLASS]**: Se profesionalizó el código creando la prop `glass` en `RacingCardContainer.tsx`. Esta propiedad centraliza el estilo de transparencia, desenfoque profundo y borde dorado neón. Se añadieron comentarios técnicos detallados en el componente para facilitar su uso.
  - **[UNIFICACIÓN CONTACTO]**: Se aplicó la prop `glass` al formulario de contacto y a todas las `InfoCard.tsx` (Email, Teléfono, etc.), logrando que toda la web comparta el mismo lenguaje visual de "vidrio esmerilado" y opulencia.
  - **[CONFIGURACIÓN]**: El usuario seleccionó el tema `SILVER_PREMIUM` como activo para la sesión final.

**Abril 2026 - Imperia Visual Editor (Revolución del Workflow)**

- **19/04/2026 - Refactor de UI & Navegación "Go-to-Source":**
  - **[UI SIMPLIFICADA]**: Se eliminó la redundancia de pestañas (Componentes/Explorador). El `ProjectExplorer` es ahora la vista única y persistente a la izquierda, funcionando como un IDE profesional.
  - **[NAVEGACIÓN AUTOMÁTICA]**: Al cliquear cualquier elemento en el visor (Iframe), el explorador se expande automáticamente, resalta el archivo `.tsx` correspondiente y su código se carga de forma instantánea en el panel inferior (`CodePanel`).
  - **[SINCRONIZACIÓN DE SCROLL 1:1]**: Se resolvió el bug del "cuadro de selección flotante". Ahora el SDK envía coordenadas en tiempo real al hacer scroll dentro del Iframe, permitiendo que los marcos de selección (`VisualOverlay`) se mantengan perfectamente pegados a los elementos visuales sin importar el desplazamiento.
  - **[DETECCIÓN INDESTRUCTIBLE]**: El SDK migró a `e.composedPath()` para la captura de eventos. Esto permite que elementos con alta profundidad (como el logo IV o iconos anidados) transmitan correctamente sus metadatos (`data-imperia-*`) al padre, garantizando una respuesta del 100% al clic.
  - **[MOTOR AST V2]**: Se mejoró el parseador de escenas (`/api/scene/parse`). Ahora es capaz de resolver exportaciones por alias (`export default Navbar`) siguiendo el símbolo original y cuenta con un "Greedy Fallback" que detecta el root JSX de forma agresiva, eliminando errores 404 de parseo.
  - **[MAPPING GLOBAL]**: Los componentes de layout (`Header.tsx`, `Navbar.tsx`, `Footer.tsx`) y las secciones principales de la home fueron inyectados con metadatos, completando la experiencia de edición visual de punta a punta.
  - **[ESTABILIDAD]**: Se blindó el `PropertiesPanel` contra errores de runtime (`null value at styles.x`) mediante validaciones de existencia de nodo, permitiendo una transición fluida entre selección de elementos externos e internos.

**Junio 2026 - Rebranding Minimalista "Grabar Nos Une"**

- **25/06/2026 - Transición a Tema Claro y Rodillo Artesanal:**
  - **[OBJETIVO]**: Adaptar la web al manual de marca del cliente con una identidad minimalista física, clara, basada en texturas de pasadas de rodillo e insumos tradicionales de grabado.
  - **[RECONFIGURACIÓN DE TEMA]**: Se modificó el tema `PURPLE_CRAFT` en `config.ts` estableciendo un fondo claro premium (`#FAF9FB`) con un patrón SVG inline que emula las pasadas de rodillo con tinta y papel de algodón de forma sutil.
  - **[CORRECCIÓN DE CONTRASTE GLOBAL]**: Se modificaron todos los componentes principales y páginas (`HeroStatic`, `MainCategories`, `CategoryBanners`, `BestSellers`, `AboutPreview`, `CommercialInfo`, `Testimonials`, `ProductCard`, `InfoCard`, `Footer`, `Navbar`, `/products`, `/about`, `/contact`) para cambiar los textos estáticos en blanco y lilas por tonos oscuros legibles (`text-gray-900`, `text-gray-700`, `text-gray-600`), eliminando glows galácticos y sombras invasivas.
  - **[REORGANIZACIÓN NAV/FOOTER]**:
    - El `Footer.tsx` conservó un fondo oscuro propio (`backgroundFooter` del tema: `#1A0A1D`) y se le aplicó un filtro CSS `brightness(0) invert(1)` al logo corporativo para mostrarlo en blanco de forma minimalista.
    - La pastilla flotante `Navbar.tsx` se modificó para usar el color púrpura profundo del tema en lugar del color negro puro, dándole cohesión estética total al degradado inferior.
  - **[INTEGRACIÓN PNG Y LINTER FIXES]**:
    - Se integraron los archivos PNG reales entregados por el cliente para el fondo (`textura para fondo.png`), las tarjetas (`grabar nos une palabra repetida textura.png`) y el logo corporativo (`logo con nombre.png`), reemplazando patrones SVG base y actualizando rutas SEO.
    - Se solucionaron de raíz las advertencias de compilación `@next/next/no-img-element` en `ProductCard.tsx`, `AboutPreview.tsx`, `CategoryBanners.tsx` y `app/products/page.tsx` migrando todas las etiquetas de imagen nativas a componentes optimizados `<Image />` de `next/image` con propiedades reactivas y cargando las imágenes desde assets estáticos.
  - **[GIT SYNC]**: Se integraron todos los cambios y se subieron exitosamente al repositorio en GitHub `https://github.com/indioDarwinFreud/grabarnosune.git` en la rama `main`, garantizando la preservación del proyecto sin afectar el repositorio original.

- **26/06/2026 - Limpieza General del Proyecto:**
  - **[LIMPIEZA DE CÓDIGO MUERTO]**: Se eliminaron componentes no utilizados (`BannerCard.tsx`, `InfoCard.tsx`, `NeonButton.tsx`, `RacingCardContainer.tsx`) y archivos huérfanos (`TarjetaPersonalElla.jpeg`, `grabar_about_old.png`, `assets/logo.png`, `logo grabar nos une.png`, `logotipo grabar nos une.png`, carpeta `brizel/`, carpeta vacía `utils/`, `types/vanta.d.ts`, interface `PortfolioItem`).
  - **[FIXES]**: Se corrigió `lang="en"` → `lang="es"` en `layout.tsx`. Se actualizó `fontFamily.display` a `sans-serif` en `tailwind.config.ts`. Se reemplazó la referencia a `/favicon.ico` por el logo PNG en `config.ts`.
  - **[DEPENDENCIAS]**: Se purgaron ~24 paquetes no utilizados de `package.json` (dnd-kit, monaco-editor, tsparticles, swiper, three, vanta, next-auth, zustand, drizzle-orm, etc.). Se renombró el proyecto a `grabarnosune`.
  - **[BUILD]**: Build de producción exitoso (exit code 0). Se requirió limpiar cache `.next/` para el modo dev tras los cambios de dependencias.

**Julio 2026 - Integración de Recursos Visuales**

- **04/07/2026 - Actualización de Imágenes de Gorras y Limpieza de Código:**
  - **[CATÁLOGO]**: Se actualizó el producto "Gorras Trucker Sublimables" (`id: 5`) reemplazando la imagen temporal por la foto real de gorras en general (`/product/GorrasTodosColores.png`).
  - **[PRODUCTOS NUEVOS]**: Se agregaron dos productos específicos al catálogo de gorras: "Gorra Trucker Gris Oscura" (`id: 7`, `/product/GorraGrisOscura.png`) y "Gorra Trucker Verde y Gris" (`id: 8`, `/product/GorraVerdeMediaGris.png`), con precios de $4.000 y stock inicial.
  - **[CALIDAD]**: Validación de compilación aprobada con éxito. Se corrigieron errores de linter en `data.tsx` eliminando importaciones no utilizadas (`MessageSquareQuote`, `ShieldCheck`).

- **06/07/2026 - Rediseño HeroStatic, Limpieza de Código y Nuevos Productos:**
  - **[HEROSTATIC]**: Logo agrandado (`max-w` 580→1000, imagen 580×290→1200×600), interlineado del contenido derecho compactado (`gap-3`→`gap-2`, `leading-relaxed`→`leading-snug`, botones `py-2.5 px-6`).
  - **[DIRECCIÓN]**: Actualizada a "Chacabuco 99 - Ciudad - Mendoza (Esquina Rioja)" en `config.ts`. Arreglada URL de Google Maps (coordenadas exactas).
  - **[PRECIOS]**: Eliminada la propiedad `price` de productos y variantes (types, data, ProductCard).
  - **[ESTANDARIZACIÓN]**: Arreglados 3 issues altos de auditoría: URL mapsLink rota, `font-gotham`→`font-alt` en Footer, `text-6.5xl` agregado a `tailwind.config.ts`.
  - **[LIMPIEZA]**: Eliminado `console.log` de ImperiaEditorProvider, borrado `lib/utils.ts` (código muerto), directorios vacíos e imágenes huérfanas eliminados.
  - **[SVG FILTERS]**: IDs de filtros SVG únicos via `useId()` para evitar colisiones globales.
  - **[UNIFICACIÓN]**: Carpeta `public/assets/productos/` movida a `public/product/`.
  - **[PRODUCTOS NUEVOS]**: Agregados "Remera Blanca Algodón Premium", "Remera Negra Algodón Premium" y "Buzo Negro Algodón Premium" al catálogo. Imagen de "Remeras de Spun Premium" actualizada a `RemeraBlancaSpun.png`.
  - **[BUILD]**: Build de producción exitoso (exit code 0) tras todos los cambios.

- **06/07/2026 - Agrupamiento de Gorras Trucker y Soporte de Variantes:**
  - **[CORRECCIÓN GORRAS]**: Se renombró el producto de id: 5 a "Gorras Trucker" eliminando "Sublimables" tanto del catálogo como de la descripción del sitio en `config.ts` dado que esa tela no se sublima.
  - **[VARIACIONES INTERACTIVAS]**: Se actualizaron las interfaces en `types/index.ts` y se refactorizó `ProductCard.tsx` para soportar un arreglo de `variants`. Al hacer clic en los círculos de color, cambian la imagen, el precio, el stock y el enlace/mensaje de WhatsApp en tiempo real.
  - **[CONSOLIDACIÓN]**: Se eliminaron los productos individuales sueltos de gorras (id: 7 e id: 8) de `data.tsx` y se integraron como variantes del producto principal.

- **16/07/2026 - Actualización Masiva del Catálogo y Sistema de Precios:**
  - **[CAMPO PRICE]**: Se agregó la propiedad opcional `price?: number | string | null` a las interfaces `Product` y `ProductVariant` en `types/index.ts`. Permite mostrar precios numéricos (formateados como `$X.XXX`) o strings (ej: `"Consultar"`) directamente en la tarjeta.
  - **[PRODUCTCARD]**: Se actualizó `ProductCard.tsx` para mostrar el precio en la línea de subtítulo (junto a `location`), en color primario con tipografía negrita de alto impacto. El precio también se incluye en el texto del mensaje de WhatsApp generado dinámicamente.
  - **[CATÁLOGO COMPLETO — 29 productos]**: Se reemplazó el catálogo parcial por la lista real del cliente con precios:
    - _Textiles:_ Remeras algodón adulto ($8.200), niño ($5.400), talle especial ($9.650), spun adulto ($5.900), spun niño ($2.900), buzo cuello redondo ($21.000), buzo canguro ($23.000), campera ($24.490).
    - _Gorras:_ Trucker adulto ($3.750, variantes de color), trucker niño ($3.550), prelavada ($5.800).
    - _Tazas:_ Cerámica nacional ($3.100), cerámica color interior ($3.900), polímero ($1.650), mimo ($2.700).
    - _Insumos:_ Papel sublimación, tintas, Sublimate aerosol ($4.400), Papel Holofan Inkjet estrellita (Consultar), Winky Paper (Consultar).
    - _Bazar y souvenirs:_ Yerbera/azucarera Workat ($8.900), cubiertos —cuchillo/tenedor/cuchara ($365 c/u)—, vaso cristal glitter ($1.190 / $1.790 personalizado), vaso Argentina (Consultar), vasos milkshake 380cc ($890) y 330cc ($990), valijita plástica ($1.490).
  - **[IMÁGENES]**: Todos los productos mapeados a imágenes reales existentes en `/public/product/`.
  - **[BUILD]**: Build de producción exitoso (exit code 0) tras limpieza de caché `.next/`.

- **21/07/2026 - Correcciones de Catálogo:**
  - **[GORRAS]**: Se movieron las variantes "Gris Oscura" y "Verde y Gris" de `Gorra Trucker Adulto` (id: 9) a `Gorra Prelavada Gastada` (id: 11), ya que esos colores corresponden al modelo prelavado.
  - **[TAZA MIMO]**: Se renombró "Taza Kawaii con Asa Corazón" a "Taza Mimo" (nombre real del producto).
  - **[MATE SUBILMATE]**: Se reestructuró la ficha del mate de polímero: ahora la imagen principal por defecto es la foto con los 6 mates (`/product/MateGeneral.jpeg`) y se conservaron las variantes de colores de interiores (`Sublimate1` a `Sublimate6`). Se eliminó el registro duplicado con precio sin definir.
  - **[CUBIERTOS PLÁSTICOS]**: Se actualizaron las fichas de Cuchillo, Tenedor y Cuchara asignando sus fotos de productos estampados (`CUCHILLO.png`, `tenedor.png`, `cuchara.png`) como imágenes principales, y agregando como variantes seleccionables las placas informativas BPA Free (`especificacion CUCHILLO.png`, `especificacion cubierto.png`, `especificacion cuchara.png`), la foto del set completo (`PLACA PRINCIPAL CUBIERTOS 2.png`) y la demostración de uso (`PLACA PRINCIPAL CUBIERTOS.png`).
  - **[WINKY PAPER]**: Se eliminó definitivamente el producto duplicado/separado `Llavero Winky Paper Personalizado` (id: 33) y se integró su imagen ([`/product/Llavero.jpeg`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/public/product/Llavero.jpeg)) como una variante de vista dentro del único producto `Winky Paper Termocontraíble` (id: 24).
  - **[CAMPERA FRISA INVISIBLE]**: Se actualizó el producto `id: 14` a `Campera Frisa Invisible` asignando su foto real ([`/product/Camperafrizainvisible.jpeg`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/public/product/Camperafrizainvisible.jpeg)) y precio `Consultar`.
  - **[INSTAGRAM REDES]**: Se ordenó la sección de redes sociales para mostrar primero Instagram Insumos (`@grabarnosuneinsumos`) y luego Instagram General (`@grabarnosune`).
  - **[ESTANDARIZACIÓN DE CATEGORÍAS DE MATERIALES]**: Se unificaron las 7 categorías principales de materiales en `MaterialsGrid.tsx` y en el filtro interactivo de productos de `ProductsContent.tsx`: _Textil, Polímero, Aluminio, Insumos para estampar, Cartón, Papeles especiales, Plástico_.

- **17/07/2026 - Refactor General y Limpieza Profesional:**
  - **[DESCRIPCIÓN]**: Mejorada la description del sitio en `config.ts`: texto más limpio y profesional, eliminada mención a "vinilos".
  - **[BACKGROUNDS ROTOS]**: Eliminadas las referencias a `silver_bg.png` y `blue_bg.png` de los temas inactivos. Campo `backgroundImage` vuelto opcional.
  - **[CÓDIGO MUERTO]**: Eliminados 18 archivos de imagen no referenciados en `public/product/` y `public/assets/`. Eliminadas dependencias `clsx` y `tailwind-merge` de `package.json`. Eliminada clase CSS `.text_balance` no utilizada.
  - **[IMPERIA EDITOR]**: Eliminado por completo el `ImperiaEditorProvider` (126 líneas de SDK) y todos los atributos `data-imperia-id` y `data-imperia-path` de los 11 componentes que los usaban. Eliminada carpeta `components/providers/`.
  - **[COMENTARIOS]**: Limpiados todos los JSDoc masivos de componentes, `config.ts`, `data.tsx`, `types/index.ts` y `globals.css`.
  - **[EXPORTS]**: Estandarizados todos los componentes a `export default function Component()`.
  - **[RUTA ROTA]**: Corregida ruta de imagen en `about/page.tsx` (`/assets/productos/taza_orca.png` → `/product/taza_orca.png`).
  - \*\*[SEPARADOR]`: Cambiado de color plateado hardcodeado a usar el color primario del tema activo.
  - **[SCROLL LOCK]**: Fixeado scroll del fondo al abrir tutoriales (GuideModal) con `position: fixed` + `overscroll-behavior: contain`.
  - **[MOBILE NAVBAR OVERLAP]**: Agregado `pb-24` al `<main>` de la Home y ajustado padding en Contacto y GuideModal para evitar que el Navbar fijo tape botones en mobile.
  - **[TIPS TAZAS]**: Mejorados los tips del tutorial de sublimación de tazas con información real de fuentes especializadas.
  - **[FIX NEXT CONFIG - image.png]**: Se documentó el error externo `Cannot read "image.png" (this model does not support image input)` proveniente de herramientas/IA que analizan el workspace. No existe `image.png` en el proyecto. Como prevención, se agregó la sección `images: { remotePatterns: [] }` en `next.config.ts` para evitar fallos de compilación por detección de imágenes.
- **21/07/2026 - Unificación de Papel de Sublimación Art-Jet:**
  - **[UNIFICACIÓN DE FICHA DE PAPEL]**: Se unificaron los papeles A3 y A4 en una **única tarjeta de producto** (`id: 1`):
    - **Portada principal**: Imagen de presentación `/product/AgregarEnPlacaDePapelSublimar.jpeg`.
    - **Variantes interactivas**: Accesibles mediante botones de opción para visualizar la foto del formato A3 (`/product/PapelA3.jpeg`) y A4 (`/product/PapelA4.jpeg`).
    - **Descripción**: Especifica que la resma Art-Jet de 100g está disponible en formatos A3 y A4 con secado rápido y 99% de transferencia.
- **21/07/2026 - Mantenimiento de Iconografía en Footer y Contacto:**
  - **[FOOTER & CONTACTO]**: Se conservaron los iconos vectoriales originales de Lucide (`Clock`, `MapPin`) en el Footer y en el Formulario de Contacto para mantener la pulcritud del diseño.

---

## CAMBIOS — SESIÓN 21/07/2026 (Segunda Parte)

- **21/07/2026 - Eliminación de imagen placeholder en Tutorial Holofan:**
  - **[DATA]**: Se eliminó la propiedad `infographicImage: "/product/SacarInfoParaInicio.jpeg"` del `blogPost id: 2` (Efecto Estrellita / Papel Holofan). Esa imagen era un placeholder con texto en blanco y negro que se mostraba incorrectamente en el modal del tutorial.

- **21/07/2026 - Limpieza de infoGuides en ProductsContent:**
  - **[PRODUCTOS]**: Se eliminó el item `id: 6` de `infoGuides` (Horarios y Ubicación de Retiro, imagen `horario.png`) de la sección "Guías de Talles & Medidas" porque no tenía relación con fichas técnicas de prendas.

- **21/07/2026 - Corrección de variante errónea en Remera Manga Corta Adulto:**
  - **[DATA]**: Se eliminó la variante "Detalle Cuello Estándar" (`colorCode: "#3b82f6"`, imagen `TipoRemeraSublimarCuelloEstandar.png`) del producto `id: 6`. El color celeste no corresponde a ningún color real de la prenda y la imagen era una ficha técnica, no una variante de color. La tarjeta quedó con solo dos variantes reales: **Blanco** y **Negro**.

- **21/07/2026 - Eliminación de categoría Aluminio:**
  - **[MATERIALSGRID]**: Se eliminó el card de "Aluminio" del componente `MaterialsGrid.tsx` (el usuario lo hizo manualmente).
  - **[PRODUCTSCONTENT]**: Se eliminó "Aluminio" del array `categories` (filtros) y se limpió la rama `else if (catLower === "aluminio")` de la lógica de filtrado.

- **21/07/2026 - Corrección de errores en ProductsContent.tsx:**
  - Se corrigió `"use client"` sin punto y coma (error de parseo).
  - Se eliminó el import de `useMemo` que no estaba siendo utilizado.

- **21/07/2026 - MaterialsGrid con links a categorías de productos:**
  - **[MATERIALSGRID → PRODUCTSCONTENT]**: Se agregó la propiedad `href` a cada item de `MaterialsGrid.tsx` y se envolvió cada tarjeta con `<Link>` de Next.js. Al hacer clic en un material en la home, se navega a `/products?category=X` con el filtro preseleccionado correspondiente:
    - Textil → `/products?category=Textil`
    - Polímero → `/products?category=Pol%C3%ADmero`
    - Insumos para Estampar → `/products?category=Insumos+para+estampar`
    - Cartón → `/products?category=Cart%C3%B3n`
    - Papeles Especiales → `/products?category=Papeles+especiales`
    - Plástico → `/products?category=Pl%C3%A1stico`
  - Se agregó un indicador visual "Ver →" en hover para comunicar la interactividad.

- **22/07/2026 - Incorporación de Nuevos Productos y Fotografías Reales:**
  - **[CATÁLOGO]**: Se agregaron 6 nuevos productos y se actualizaron variantes existentes en `data.tsx` en base a las especificaciones y precios enviados por Daiana:
    - **Vaso de Café Térmico** (`id: 33`): $4.100 (`VASO CAFE.png`).
    - **Jarro Térmico de Polímero** (`id: 34`): $4.400 (`JARRO TERMICO.png`).
    - **Jarro Térmico con Pico** (`id: 35`): $4.600 (`JARRO CON PICO.png`) con variantes de tapa y vista de pico (`jarro con pico 2.png`, `jarro con pico 3.png`).
    - **Jarro Osito con Asa** (`id: 36`): $4.900 (`jarro osito.png`) con variantes de color Celeste y Rosa (`jarro osito color celeste.png`, `jarro osito color rosa.png`).
    - **Rompecabezas de Polímero 24 Piezas** (`id: 37`): $5.550 (`rompecabezas 24 piezas.png`).
    - **Rompecabezas de Polímero 16 Piezas** (`id: 40`): $3.900 (`rompecabezas 16 piezas.png`).
    - **Llavero de Polímero Rectangular** (`id: 38`): $390 (`llavero rectangular.png`).
    - **Remera Niño Algodón Peinado 24.1** (`id: 7`): Actualizada la imagen principal a la foto real (`remera niño algodon peinado 24.1.png`) y agregadas variantes de color Blanco y Negro con sus respectivas imágenes.
    - **Buzo Cuello Redondo Clásico** (`id: 12`): Conservado como producto estándar ($21.000, `BuzoNegro.png`).
    - **Buzo Cuello Redondo Frisado Peinado Calidad Premium** (`id: 39`): Agregado como producto independiente ($21.000, `BuzoCuelloRedondoFrisadoPeinadoDeAlgodonCalidadPremium.jpeg`).

- **22/07/2026 - Reestructuración Simétrica de MaterialsGrid a 8 Categorías:**
  - **[MATERIALSGRID]**: Se agregaron las categorías **Cerámica** (`/Ceramica.jpeg`) y **Madera** (`/MADERA.png`), pasando de 6 a 8 ítems en total.
  - **[DISEÑO SIMÉTRICO]**: Se ajustó la grilla a `lg:grid-cols-4` (4 columnas x 2 filas exactas en pantallas grandes/PC y 2 columnas x 4 filas en Tablet/Móvil), logrando un diseño 100% equilibrado y libre de tarjetas impares o huecos flotantes.
  - **[PRODUCTSCONTENT]**: Se actualizaron las categorías y filtros en `/products` para dar soporte nativo a "Cerámica" y "Madera".

- **27/07/2026 - Corrección de Catálogo y Recategorización Cerámica vs Polímero:**
  - **[MATERIALSGRID]**: Se actualizó la descripción del card de Cerámica a `"Tazas de cerámica nacional, importada triple AAA y tazas Orca."` y la insignia a `"Piezas & Tazas"`.
  - **[CATÁLOGO DE POLÍMERO]**: Se cambiaron de categoría a `"Polímero"` la Taza de Polímero (Plástica) (`id: 16`), la Taza Mimo (`id: 17`), la Taza Mimo Asa Corazón (`id: 15`), el Mate de Polímero Sublimate (`id: 18`), el Vaso de Café Térmico (`id: 33`) y los cubiertos Cuchillo/Tenedor/Cuchara (`id: 20`, `id: 21`, `id: 22`).
  - **[ACTUALIZACIÓN DE PRECIOS]**: Se actualizaron los precios de la Taza de Cerámica Perlada (`id: 31`) y Taza de Cerámica Glitter (`id: 30`) de $4.200 a **$4.690**. Campera Frisa Invisible (`id: 14`) actualizada a **$24.490**.
  - **[FILTRADO DINÁMICO & VISIBILIDAD]**: Se refactorizó la lógica en `ProductsContent.tsx` para separar Cerámica y Polímero. Se condicionó la sección "Guías de Talles & Medidas" a mostrarse solo en "Todas" y "Textil". Se reubicaron las insignias de las guías fuera de la imagen.
  - **[NUEVOS PRODUCTOS DE POLÍMERO]**: Se incorporaron 5 artículos nuevos al catálogo:
    - Llavero Hueso de Polímero (`id: 41`, $390, `hueso.png`)
    - Taza de Polímero Colección Pasteles (`id: 42`, $1.650, `coleccion pasteles.png`)
    - Termo Sublimable (`id: 43`, $12.100, `termo sublimable.png`)
    - Burbujero (`id: 44`, $1.490, `burbujeros.png`)
    - Vaso Acrílico Glitter 350cc (`id: 45`, $1.490, `vaso acrilico glitter 300 cc.png`) con descripción real completa de colores y medidas.
  - **[IMAGEN BUZO CANGURO]**: Asignada la imagen real `buzo canguro con capucha frisa invisible.png` al producto `id: 13`.

- **27/07/2026 - Auditoría de Código y Refactor Técnico:**
  - **[CRÍTICO - DATA.TSX]**: Se detectó que `data.tsx` (964 líneas) contiene **JSX de Lucide icons** dentro de los arrays `itemsNavbar` y `contactData`, rompiendo la separación de responsabilidades. Los datos no deben contener JSX renderizable. Se recomienda mover los iconos a los componentes de layout. Además, el archivo es monolítico y debería dividirse en `data/products.ts`, `data/navigation.ts`, `data/testimonials.ts`, `data/blog.ts`.
  - **[CRÍTICO - FOOTER]**: En `components/layout/Footer.tsx:12-13`, se filtran datos por strings mágicos (`"Ubicación"`, `"Facebook"`, `"Instagram"`). Si se cambian esos títulos en `contactData`, el footer se rompe silenciosamente. Se recomienda usar IDs fijos o una propiedad `type` en los datos.
  - **[CRÍTICO - COLORES HARDCODEADOS]**: El color `#71007A` aparece hardcodeado en al menos 6 archivos fuera de `config.ts` (HeroStatic, Testimonials, button.tsx, etc.), debilitando el sistema Config-Driven. Deben reemplazarse por `var(--primary-color)`.
  - **[ALTO - ARCHIVOS CON ESPACIOS]**: `public/` contiene 3 archivos con espacios (`logo con nombre.png`, `textura para fondo.png`, `grabar nos une palabra repetida textura.png`). Deben renombrarse a `logo-con-nombre.png`, `textura-fondo.png`, `grabar-nos-une-textura.png` y actualizar rutas en `config.ts` y componentes.
  - **[ALTO - SEO]**: En `app/layout.tsx` faltan `metadataBase`, `twitter:cards`, OpenGraph completo (`type`, `locale`, `siteName`). Sin `metadataBase` las URLs canónicas y OG images no tienen base absoluta.
  - **[ALTO - EVENT HANDLERS INLINE]**: En `ProductCard.tsx:171-178` se usan `onMouseOver`/`onMouseOut` inline para hover. Deben reemplazarse por clases CSS `group-hover:`.
  - **[ALTO - CÓDIGO MUERTO]**: `cardImage` en `config.ts` es un SVG data URI vacío sin efecto. `.glass-panel` en `globals.css` no se usa en ningún componente. `backgroundImage: {}` en `tailwind.config.ts` está vacío.
  - **[MEDIO - SCROLL DETECTION DUPLICADO]**: `Header.tsx` y `HeroStatic.tsx` tienen la misma lógica de scroll detection. Extraer a `hooks/useScrollPosition.ts`.
  - **[MEDIO - CATEGORÍAS INCONSISTENTES]**: `data.tsx` mezcla `"Polímero"` (con tilde) y `"Polimero"` (sin tilde) en diferentes productos. Normalizar a `"Polímero"`.
  - **[MEDIO - SITE CONFIG SIN TIPO]**: No existe una interfaz `SiteConfig` en `types/index.ts`. El objeto central del sistema Config-Driven no tiene validación TypeScript.
  - **[MEDIO - NAVBAR FRÁGIL]**: En `Navbar.tsx` se usa `itemsNavbar.slice(0, 2)` y `slice(2, 4)` para posicionar items. Si se agrega un item al medio del array, el layout se rompe. Usar mapeo completo con índice.
  - **[MEDIO - FALTA SHARP]**: `package.json` no incluye `sharp` como dependencia. Next.js lo recomienda para optimización de imágenes en producción.
  - **[MEDIO - VARIABLE NOMBRE INCORRECTO]**: En `Navbar.tsx:8`: `const router = usePathname()` debería ser `const pathname = usePathname()`. `router` sugiere el objeto `useRouter()`.
  - **[BAJO - IDS DESORDENADOS]**: Los IDs de productos saltan de `id: 18` a `id: 20` (falta `id: 19`) y `id: 40` aparece después de `id: 37`. Reordenar secuencialmente.
  - **[BAJO - MAGIC NUMBER EN BESTSELLERS]**: `BestSellers.tsx:21` usa `productsData.slice(0, 6)` con 6 hardcodeado. Mover a `config.ts` como `featuredCount`.
  - **[BAJO - ACCESSIBILITY]**: SVG filters decorativos sin `aria-hidden="true"`. Selectores de variantes en `ProductCard` sin `aria-label`. Mejorar accesibilidad general.

- **29/07/2026 - Correcciones de Layout en Formulario de Contacto (Mobile & Desktop):**
  - **[NUESTRAS REDES]**: Se rediseñó la sección de redes sociales en `ContactForm.tsx`, pasando de un layout `grid-cols-3` (que provocaba overflow del handle `@grabarnosuneinsumos` en pantallas chicas) a una lista vertical (`flex flex-col gap-3`) idéntica a "Contacto Directo". Se implementaron contenedores de íconos con `shrink-0` y texto con `min-w-0 flex-1 truncate` garantizando un diseño responsivo robusto y estéticamente superior.
  - **[CONTACTO DIRECTO (EMAIL)]**: Se solucionó el recorte del correo electrónico en la vista móvil. Se reemplazó la clase `truncate` por `break-all` junto con tipografía adaptable (`text-xs sm:text-sm`). Esto permite que la dirección de email se ajuste a múltiples líneas si es necesario, mientras su ícono lateral mantiene el tamaño correcto gracias a la directiva `shrink-0`.

- **30/07/2026 - Incorporación de Productos y Rediseño de ProductCard:**
  - **[NUEVO PRODUCTO - VASO DE FIESTA]**: Se agregó el producto **Vaso de Fiesta** (`id: 46`, `VasoFiesta1.jpeg` portada, `VasoFiesta2.jpeg` vista 2).
  - **[NUEVO PRODUCTO - LUNCHERA ORGANIZADOR]**: Se agregó al catálogo en `data.tsx` el producto **Lunchera Organizador Transparente** (`id: 47`, $2.490), usando `LUNCHERA1.png` como foto principal y `LUNCHERA2.png` como variante de vista.
  - **[REDISEÑO CARDS]**: Se renovó por completo `ProductCard.tsx` con navegación por flechas (`ChevronLeft`/`ChevronRight`), indicador de puntos y botones de opciones sobrios tipo pastilla.
- **03/08/2026 - Nuevo Producto: Taza Mágica de Cerámica:**
  - **[NUEVO PRODUCTO]**: Se agregó **Taza Mágica de Cerámica** (`id: 48`, $5.100) al catálogo en `data.tsx`. Imagen real: `/product/TazaMagicaCeramica.jpeg`. Categoría: `Cerámica`. Stock: 20. Ubicada junto a las demás tazas de cerámica (Taza Glitter id:30 y Taza Perlada id:31).
  - **[CORRECCIÓN PRECIO]**: Se actualizó el precio del **Vaso Cristal con Glitter 450ml** (`id: 25`) de $1.190 a $1.390 como precio base del producto.

- **05/08/2026 - Incorporación de Medias Sublimables y Auditoría de Categorías:**
  - **[NUEVO PRODUCTO]**: Se incorporó **Medias Sublimables** (`id: 49`, $3.500) como una única tarjeta de producto en `data.tsx` con tres variantes de muestra de diseños sublimados: `Selección / Messi` (`MediasArgMessi.jpeg`), `Blanco y Negro` (`MediasBlancoNegro.jpeg`) y `Homero Simpson` (`MediasHomero.jpeg`). Las fotos son ejemplos de diseños sublimables, no colores de producto.
  - **[CORRECCIÓN DE CATEGORÍAS]**: Se auditaron y corrigieron las categorías de todos los productos de bazar y souvenirs. Los siguientes productos estaban con `category: "Regalos"` y se migraron a `category: "Plástico"` para aparecer correctamente en el filtro de Plásticos:
    - **Vaso Cristal con Glitter 450ml** (`id: 25`)
    - **Vaso Argentina Tapa Pelota** (`id: 26`)
    - **Vaso Milkshake 380cc** (`id: 27`)
    - **Vaso Milkshake 330cc** (`id: 28`)
    - **Valijita Plástica Mediana Souvenir** (`id: 29`)
    - **Botellita Souvenir con Sorbete** (`id: 32`)
  - **[FILTRADO ESTRICTO]**: Se refactorizó la lógica de `ProductsContent.tsx` para que los filtros de categoría realicen coincidencias **estrictas** por `product.category` (en lugar de búsquedas por fullText). Esto evita la filtración cruzada de productos entre categorías no relacionadas.

- **07/08/2026 - Corrección de Categoría y Precios por Variante para Tazas de Cerámica:**
  - **[CORRECCIÓN CATEGORÍA]**: Se corrigió la categoría del producto **Taza de Cerámica Nacional / Taza Orca AAA** (`id: 2`) en [data.tsx](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/data.tsx) cambiando `category: "Sustratos"` por `category: "Cerámica"`.
  - **[PRECIOS DINÁMICOS POR VARIANTE]**: Se configuraron las variantes del producto para que el precio cambie dinámicamente: la opción **Cerámica Nacional** muestra el precio base de **$3.100**, mientras que al seleccionar la variante **Taza Orca AAA** el precio cambia automáticamente a **$3.900** (y se actualiza el mensaje de WhatsApp).

- **10/08/2026 - Placa "Liquidación Invierno -20%" para Prendas de Abrigo:**
  - **[TYPES]**: Se agregó la propiedad opcional `badge?: string;` a la interfaz `Product` en `types/index.ts`.
  - **[PRODUCTCARD]**: Se actualizó `ProductCard.tsx` para renderizar un distintivo/placa flotante (`Liquidación Invierno -20%`) con gradiente de marca púrpura, desenfoque de fondo y borde sutil en la esquina superior izquierda de la tarjeta de producto.
  - **[PRODUCTOS]**: Se asignó la placa a los 4 productos de abrigo/invierno en `data.tsx`: **Buzo Cuello Redondo** (`id: 12`), **Buzo Canguro con Capucha** (`id: 13`), **Campera Frisa Invisible** (`id: 14`) y **Buzo Cuello Redondo Frisado Peinado Calidad Premium** (`id: 39`).

- **10/08/2026 - Incorporación de nuevos productos y nueva categoría Acero / Aluminio:**
  - **[NUEVO PRODUCTO - TAZA INTERIOR COLOR IMPORTADA]**: Se incorporó **Taza de Cerámica Interior Color Importada** (`id: 50`, $3.900, `/product/TazaInterirorColorImportada.jpeg`). Categoría: `Cerámica`.
  - **[NUEVO PRODUCTO - BOTELLA TÉRMICA LECHERA]**: Se incorporó **Botella Térmica Lechera** (`id: 51`, $13.500, `/product/BotellaTermicaLechera.png`). Categoría: `Acero`.
  - **[NUEVA CATEGORÍA - ACERO / ALUMINIO]**: Se creó la nueva tarjeta de categoría **Acero / Aluminio** (`id: 9`) en `MaterialsGrid.tsx` utilizando el icono vectorial enviado por la clienta (`/product/acero aluminio.png`).
  - **[CORRECCIÓN ENLACE DE CATEGORÍA]**: Se solucionó el emparejamiento de la URL (`/products?category=Acero`) en `ProductsContent.tsx` para que reconozca la pastilla **"Acero / Aluminio"** como activa y filtre correctamente la Botella Térmica Lechera y el Termo Sublimable al hacer clic desde el inicio.

- **11/08/2026 - Corrección de Precio y Recategorización de Productos Plásticos:**
  - **[PRECIO - VASO ARGENTINA TAPA PELOTA]**: Se corrigió el precio del producto `id: 26` (**Vaso Argentina Tapa Pelota**) en `data.tsx` a **$1.090** según indicación de la clienta.
  - **[RECATEGORIZACIÓN PLÁSTICO]**: La clienta reportó que había artículos de plástico/bazar ubicados erróneamente en la categoría `"Polímero"`. Se revisó y se reubicaron los siguientes 5 productos a la categoría `"Plástico"`:
    - **Cuchillo Personalizable** (`id: 20`) — de `"Polímero"` → `"Plástico"`
    - **Tenedor Personalizable** (`id: 21`) — de `"Polímero"` → `"Plástico"`
    - **Cuchara Personalizable** (`id: 22`) — de `"Polímero"` → `"Plástico"`
    - **Burbujero** (`id: 44`) — de `"Polímero"` → `"Plástico"`
    - **Vaso Acrílico Glitter 350cc** (`id: 45`) — de `"Polímero"` → `"Plástico"`
- **12/08/2026 - Nuevo Producto: Vaso Térmico de Silicona:**
  - **[NUEVO PRODUCTO]**: Se incorporó **Vaso Térmico de Silicona** (`id: 52`, $5.090) al catálogo en `data.tsx`. Imagen real: `/product/VasoTernicoSilicona.jpeg`. Categoría: `Polímero`.

- **25/08/2026 - Incorporación de Nuevos Productos de Plástico y Correcciones del Catálogo:**
  - **[RECATEGORIZACIÓN Y RENOMBRE CUBIERTOS A POLÍMERO]**: Según solicitud explícita de la clienta ("ESTO NO IRIA EN LA SECCION PLASTICO VA EN POLIMERO"), se migraron y renombraron a **Cuchillo de Polímero Personalizable** (`id: 20`), **Tenedor de Polímero Personalizable** (`id: 21`) y **Cuchara de Polímero Personalizable** (`id: 22`) con `category: "Polímero"` y descripciones coherentes con el material polimérico.
  - **[ELIMINACIÓN DUPLICADO VASO GLITTER 450ML]**: Se eliminó el producto duplicado **Vaso Cristal con Glitter 450ml** (`id: 25`, $1.390) que generaba confusión de precios con el de 350cc.
  - **[VARIANTE DE TAPAS VASO GLITTER 350CC]**: Se agregó la variante interactiva **"Colores de Tapa Disponibles"** al **Vaso Acrílico Glitter 350cc** (`id: 45`) vinculada a la imagen `/product/COLORES DE TAPA DISPONIBLES VASOS GLITTER.jpeg`.
  - **[6 NUEVOS PRODUCTOS EN PLÁSTICO]**:
    - **Kit de Juego para Masas** (`id: 53`, $1.590, `/product/Kit de juego para Masas.jpeg`): 3 accesorios surtidos + 6 cortantes 4.5cm + 1 palo de amasar 11cm.
    - **Botella Plástica Caramañola 750cc** (`id: 54`, $1.549, `/product/Botella plástica caramañola.jpeg`): estilo deportiva en colores fuertes y pasteles.
    - **Vaso con Tapa Rígida y Sorbete Color 473ml** (`id: 55`, $1.400, `/product/VasoTapaRigida.jpeg`): variantes Negro, Blanco y Natural traslúcido.
    - **Vaso Glitter con Tapa Plana y Sorbete 330cc** (`id: 56`, $1.290, `/product/VasoGliter.jpeg`): sorbete descartable transparente incluido (8x13cm).
    - **Vaso de Plástico 300cc con Tapa Plana y Sorbete** (`id: 57`, $1.100, `/product/VasoPlasticoTapaPlanaSorbete.jpeg`): disponible en colores pasteles.
    - **Vaso de Plástico con Pico Antiderrame 300cc** (`id: 58`, $1.100, `/product/VasoPlasticoPicoAntiaderente.jpeg`): colores pasteles y fuertes (8x13cm).

- **26/08/2026 - Incorporación de Variantes de Colores para Remera de Algodón Peinado Adulto:**
  - **[REMERAS ALGODÓN PEINADO ADULTO]**: Se actualizaron las opciones del producto `id: 6` (**Remera Manga Corta Adulto Algodón**, $8.400) en `data.tsx`:
    - **Foto Principal**: `PeinadoTotoColores.jpeg` (muestra la gama completa de colores).
    - **Variantes de Color**: Blanco (`RemeraBlanca.png`), Negro (`RemeraNegra.png`), Azul (`PeinadoAzul.jpeg`), Celeste (`PeinadoCeleste.jpeg`), Lila Claro (`PeinadoLilaClaro.jpeg`) y Lila Oscuro (`PeinadoLilaOscuro.jpeg`).
  - **[INFANTILES]**: Las remeras de niños se mantuvieron sin cambios según la directiva.

- **27/08/2026 - Actualización Integral de Remeras de Algodón Peinado y Modal de Ficha Técnica:**
  - **[DESCRIPCIÓN Y DETALLES SEPARADOS]**: Se separó la información de los productos en un resumen conciso para las tarjetas del catálogo (`description`) y una ficha técnica exhaustiva (`details`) con características, toma de medidas e instrucciones de lavado.
  - **[REEMPLAZO DE FOTOS Y VARIANTES DE COLOR]**: Se incorporaron las imágenes oficiales en alta resolución (`remera algodon peinado [color].png`):
    - Blanco, Negro, Azul Francia, Lavanda (reemplazando Lila), Amarillo, Bordó, Chocolate, Naranja, Natural, Rojo, Rosado, Verde Benetton, Verde Inglés, Verde Militar.
    - Se agregó como variante la **Tabla de Talles Adultos** (`/product/TABLA DE TALLES ADULTOS UNISEX.png`).
  - **[MODAL DE PRODUCTO PREMIUM (2 COLUMNAS)]**: Se creó el componente `components/ui/ProductModal.tsx`:
    - **Columna Izquierda:** Visor principal con selector de variantes, navegación por fotos y carrusel de miniaturas en alta definición.
    - **Columna Derecha:** Título, categoría, precio destacado, selector interactivo de colores, ficha técnica completa estructurada y botón de pedido por WhatsApp dinámico.
  - **[INTERACCIÓN EN TARJETAS]**: Al cliquear la imagen o el botón "Ver ficha técnica y cuidados completos" en `ProductCard.tsx`, se abre el modal sin sobrecargar la grilla principal del sitio.
  - **[VARIANTE CELESTE]**: Se añadió la variante **Celeste** (`/product/PeinadoCeleste.jpeg`) al catálogo de remeras de algodón peinado (`id: 6`).
- **31/08/2026 (Tarde) - Separación de Tazas de Cerámica en 3 Tarjetas Independientes:**
  - **[MOTIVO]**: La clienta confirmó que son tres productos distintos y quiere que cada uno tenga su propia tarjeta de catálogo.
  - **[ANTES]**: Un único producto (`id: 2`, "Taza de Cerámica Nacional / Taza Orca AAA") con variantes internas de precio.
  - **[DESPUÉS]**: Tres tarjetas independientes:
    - **Taza de Cerámica Nacional** (`id: 2`, $3.100, `stock: null` — **sin stock**).
    - **Taza Orca** (`id: 66`, $3.500, stock: 30).
    - **Taza AAA Premium** (`id: 67`, $3.100, stock: 30, badge: "Triple AAA"). ← Precio corregido manualmente por la clienta (era $3.900).
  - Todas conservan `guideSlug: "guia-sublimar-tazas-ceramica"` y la variante de "Muestra Sublimada" con imagen real de taza grabada.

  - **[6 NUEVOS PRODUCTOS EN ACERO INOXIDABLE (`category: "Acero"`) - Solicitud Clienta]**:
    - **Termo Botella Cordón 500ml** (`id: 59`, $13.900, `/product/Termo Botella Cordon 500ml-1.jpeg`): Con tapa a rosca y cordón de agarre. Incluye variante interactiva con ficha de medidas y capacidad (`/product/Termo Botella Cordon 500ml-2.jpeg`).
    - **Vaso Térmico con Tapa de Acrílico 500ml** (`id: 60`, $13.100, `/product/VASO TERMICO TAPA ACRILICO 500ML.jpeg`): Vaso térmico sublimable con tapa de acrílico transparente, sorbete de acero y cepillo limpiador.
    - **Termo Botella con Tapa de Bambú 500ml** (`id: 61`, $13.900, `/product/Termo Botella 500ml.jpeg`): Botella térmica de acero inoxidable sublimable con detalle de madera/bambú y manija abatible.
    - **Termo Taza Térmico** (`id: 62`, $12.900, `/product/Termo Taza Termico.jpeg`): Termo de acero inoxidable con tapa multifunción tipo taza con asa ergonómica.
    - **Termo Botella Digital Inteligente** (`id: 63`, $11.900, `/product/Termo Botella Digital Inteligente.jpeg`): Termo con pantalla LED táctil indicadora de temperatura en la tapa y filtro infusor de acero.
    - **Botella Térmica Sublimable 500ml** (`id: 64`, $13.500, `/product/Botella Termica Sublimable 500ml.jpeg`): Botella térmica de doble pared lista para sublimar.
  - **[NUEVO PRODUCTO EN TEXTILES]**:
    - **Gorra de Gabardina** (`id: 65`, $4.800, `/product/GORRA GABARDINA.jpeg`): Gorra lisa 100% algodón de excelente calidad con visera curva y cierre metálico regulable.

- **31/08/2026 (Noche) - Corrección de Precios de Tazas de Cerámica:**
  - **[CORRECCIÓN MANUAL - CLIENTA]**: La clienta editó directamente en `data.tsx` el precio de la **Taza AAA Premium** (`id: 67`) de $3.900 → **$3.100**.
  - **Estado final de precios de cerámica:**
    - Taza Cerámica Nacional (`id: 2`): $3.100 — sin stock.
    - Taza Orca (`id: 66`): $3.500.
    - Taza AAA Premium (`id: 67`): $3.100, badge "Triple AAA".

- **03/09/2026 - Incorporación de Papel Tricapa y Body Bebé Algodón 24.1:**
  - **[NUEVO PRODUCTO - INSUMOS]**:
    - **Papel Tricapa Art-Jet** (`id: 68`, precio: `"Consultar"`, `/product/PapelTricapa.jpeg`): Papel de sublimación Art-Jet x 100 hojas con opciones en variantes para **Formato A4 x 100 Hojas** y **Formato A3 x 100 Hojas**.
  - **[NUEVO PRODUCTO - TEXTILES]**:
    - **Body Bebé Algodón 24.1** (`id: 69`, $5.500, `/product/BodyBlancoNegro.jpeg`): Confeccionado en 100% algodón peinado 24.1 con variantes de color Blanco y Negro.
    - **Ficha Técnica & Tabla de Talles (`details`)**: Se integró la tabla de medidas completa en el modal:
      - Talle 0 (Recién nacido)
      - Talle 1 (0 a 3 meses): 19 cm Ancho x 31 cm Largo
      - Talle 2 (3 a 6 meses): 21 cm Ancho x 34 cm Largo
      - Talle 3 (6 a 9 meses): 23 cm Ancho x 36 cm Largo
      - Talle 4 (9 a 12 meses): 25 cm Ancho x 38 cm Largo
      - Talle 5 (12 a 18 meses): 26 cm Ancho x 40 cm Largo
- **05/09/2026 - Actualización de Catálogo, Precios Insumos e Integración de Plantillas Descargables:**
  - **[REUBICACIÓN PLÁSTICO]**:
    - **Termo Sublimable** (`id: 43`, $12.100): Se cambió de categoría `Acero` a **`Plástico`** y su ubicación a `Plástico - Termos` según instrucción explícita de Daiana.
  - **[PAPEL TRICAPA ART-JET]**:
    - **Papel Tricapa Art-Jet** (`id: 68`, categoría `Insumos`): Tarjeta con portada `/product/PapelTricapa.jpeg` y precio dinámico `$14.000 / $28.000`. En su selector de opciones y modal incluye los paquetes reales:
      - **Formato A4 x 100 Hojas:** `$14.000` (`/product/Art-JetA4100Hojas.jpeg`)
      - **Formato A3 x 100 Hojas:** `$28.000` (`/product/Art-JetA3100Hojas.jpeg`)
    - **Papel de Sublimación Art-Jet** (`id: 1`): Mantiene su identidad tradicional de papel secado rápido (`/product/AgregarEnPlacaDePapelSublimar.jpeg`, `/product/PapelA4.jpeg`, `/product/PapelA3.jpeg`).
  - **[NUEVOS PRODUCTOS]**:
    - **Papel Sublistick** (`id: 70`, $1.650 c/hoja, categoría `Insumos`): Papel plástico sublimable para stickers resistentes al agua y a los rayos UV. Incluye variantes para **Base Transparente** (`/product/PapelSublistickBaseTransparente.jpeg`) y **Base Blanca** (`/product/PapelSublistickBaseBlanco.jpeg`), además de fotos de aplicación en vaso y tupper.
    - **Vaso Fiesta con Glitter** (`id: 71`, $1.400, categoría `Plástico`): Vaso de fiesta con efecto glitter, tapa de color y sorbete (`/product/VasoFiestaConGlitter.jpeg` y `/product/vasoFiestaConGlitterTapaColores.jpeg`).
    - **Taza Muchi** (`id: 69`, $2.700, categoría `Polímero`): Taza ergonómica de 440 ml con asa y base sublimables (`/product/TazaMuchi.jpeg`).
  - **[SISTEMA DE PLANTILLAS DESCARGABLES (PDF)]**:
    - Se agregó el campo `downloadableTemplates?: ProductTemplate[]` a `types/index.ts`.
    - Se implementó en `ProductModal.tsx` una sección visual premium con iconos `FileDown` que permite descargar directamente los 4 PDFs de estampa para la Taza Muchi:
      - *Diseño 1 - Flores* (`/product/DiseñoFloresMuchi.pdf`)
      - *Diseño 2 - Corazones* (`/product/DiseñoCorazonesMuchi.pdf`)
      - *Diseño 3 - Conejo* (`/product/DiseñoConejoMuchi.pdf`)
      - *Diseño 4 - Corazones Líneas* (`/product/DiseñoCorazonesMuchi_2.pdf`)
  - **[CI/GITHUB FIX]**: Se corrigió parámetro `img` sin utilizar en `ProductsContent.tsx:167` que disparaba error en `next lint` durante los checks automáticos de GitHub Actions / Vercel. `npm run lint` pasa ahora con éxito (0 errores).

- **11/09/2026 - Integración de Tabla de Talles para Remeras de Niños:**
  - **[TABLA DE TALLES NIÑOS EN PRODUCTOS]**: Se integró la foto oficial de la tabla de talles de remeras infantiles ([`public/TallesNiños.jpeg`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/public/TallesNiños.jpeg)) como variante visual interactiva y dentro de la descripción detallada (`details`) en [`data.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/data.tsx) para los productos **Remera Spun Niño** (`id: 5`) y **Remera Manga Corta Niño Algodón** (`id: 7`).
  - **[SECCIÓN GUÍAS DE TALLES & MEDIDAS]**: Se añadió la tarjeta **"Tabla de Talles Niños"** (`/TallesNiños.jpeg`) al listado de `infoGuides` en [`app/products/ProductsContent.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/app/products/ProductsContent.tsx), ordenándola junto a la tabla de adultos y guía de medidas para una visualización simétrica, ordenada y en alta resolución.
  - **[PORTAL PREVIEW & ISDIAGRAM FIT]**: Se optimizó la previsualización de imágenes (`selectedImage`) mediante `createPortal` en `document.body` y se actualizaron [`ProductCard.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/components/cards/ProductCard.tsx) y [`ProductModal.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/components/ui/ProductModal.tsx) añadiendo la detección `'talles'` a `isDiagram` para asegurar que las tablas de medidas se muestren completas con `object-contain` sin recortes.

- **14/09/2026 - Nuevo Producto: Yerbera y Azucarera Workat:**
  - **[NUEVO PRODUCTO - POLÍMERO]**: Se incorporó el set **Yerbera y Azucarera Workat** (`id: 73`, $8.900) al catálogo en `data.tsx`, categoría `"Polímero"`.
    - **Imagen principal**: `/product/Yerbera y azucarera workat_1.jpeg`.
    - **6 variantes interactivas**: Cierre Seguro, Yerbera, Azucarera, Set Completo, Set Rosa, Set Celeste (imágenes `_1` a `_6`).
    - **Ficha técnica (`details`)**: Capacidad yerbera ~400g, azucarera ~200g, material polímero virgen de alto impacto brillo espejo, tapa a rosca con cierre seguro, pico vertedor giratorio, 100% sublimables.
  - **[FIX SINTAXIS]**: Se corrigió un error de llave de cierre `}` y coma faltante en `data.tsx` (línea 1439) que quedó al insertar el producto (el objeto `Vaso Fiesta con Glitter` no estaba correctamente cerrado antes del nuevo objeto). Error `ts(1136)` resuelto.

- **21/09/2026 - Nuevo Producto: Copa de Polímero:**
  - **[NUEVO PRODUCTO - POLÍMERO]**: Se agregó la **Copa de Polímero** (`id: 74`, $3.500) al catálogo en `data.tsx` en la categoría `"Polímero"`.
    - **Imagen principal**: `/product/CopaPolimero_1.jpeg`.
    - **Variantes**: Especificaciones Técnicas (`/product/CopaPolimero_1.jpeg`) y Muestra / Apilado (`/product/CopaPolimero_2.jpeg`).
    - **Ficha técnica (`details`)**: 100% sublimable de borde a borde (full print), acabado brillo espejo deslumbrante, diseño único en el mercado, apilables entre sí o con tazas, polímero virgen de alta resistencia a impactos.

- **21/09/2026 - Nuevo Producto: Vaso Halloween:**
  - **[NUEVO PRODUCTO - PLÁSTICO]**: Se incorporó el **Vaso Halloween** (`id: 75`, $1.290) al catálogo en `data.tsx` en la categoría `"Plástico"`.
    - **Imagen principal**: `/product/VasoHalloween.jpeg`.
    - **Ficha técnica (`details`)**: Capacidad de 400ml, varios modelos y diseños temáticos disponibles, plástico resistente libre de BPA, ideal para eventos, fiestas y souvenirs.

- **23/09/2026 - Corrección y Agregado de Remeras Infantiles:**
  - **[CORRECCIÓN DE CATÁLOGO]**: Se corrigió el malentendido de edición donde se había reemplazado la `Remera Spun Niño`. Se restauró la **Remera Spun Niño** (`id: 5`) con su precio original de `$3.200` y su foto `/product/RemeraSpunNiñoBlanca.jpeg`.
  - **[NUEVO PRODUCTO]**: Se incorporó correctamente de forma independiente la **Remera Modal Premium Niño** (`id: 76`) con su precio de `$4.200` y la foto `/product/RemeraModalPremiumNiño.png`. Ambos productos coexisten en el catálogo dentro de la categoría `Textiles`.
  - **[VERIFICACIÓN CATEGORÍA TEXTIL & ID ÚNICO]**: Se validó que la Remera Modal Premium Niño pertenece a `category: "Textiles"`. Se corrigió el ID a `id: 76` para evitar colisión con el Body Bebé (`id: 69`). Se verificó que el filtro en `ProductsContent.tsx` aísla perfectamente las categorías y el linter corre limpio (0 errores).

- **29/09/2026 - Desacoplamiento de Imágenes en Remeras de Niños (Spun vs Modal):**
  - **[CORRECCIÓN DE IMÁGENES CRUZADAS]**: Se detectó que las variantes de **Remera Spun Niño** (`id: 5`) y **Remera Modal Premium Niño** (`id: 76`) tenían cruzadas las rutas de imágenes en sus selectores de variantes, provocando que la galería y el carrusel mostraran la foto del nene ("Mundo Spun") en Modal y la remera blanca lisa en Spun al cambiar de imagen.
  - **Remera Spun Niño (`id: 5`, $3.200)**: Imagen principal y variante fijadas a `/product/RemeraSpunPremiumNiño.png` (foto del niño con "Mundo Spun") + `/TallesNiños.jpeg`.
  - **Remera Modal Premium Niño (`id: 76`, $4.200)**: Imagen principal y variante fijadas a `/product/RemeraModalNiñoBlanca.jpeg` (foto de remera blanca lisa sobre madera) + `/TallesNiños.jpeg`.

- **05/10/2026 - Actualización de Mate Sublimable de Polímero e Incorporación de Bombilla para Mate:**
  - **[MATE SUBLIMABLE DE POLÍMERO]**: Se actualizó la ficha del **Mate Sublimable de Polímero** (`id: 18`, $4.400) en `data.tsx`:
    - **Imagen de portada**: Foto con acabado brillante sublimado (`/product/Mate Sublimable de Polímero-1.jpeg`).
    - **Medidas & Ficha técnica (`details`)**: Alto: 8,5 cm | Diámetro: 8 cm. Polímero virgen 100% sublimable, gran resistencia a golpes.
    - **Variantes de interior**: Rosa (`_2.jpeg`), Rojo (`_3.jpeg`), Gris (`_4.jpeg`), Azul (`_5.jpeg`), Negro (`_6.jpeg`).
  - **[NUEVO PRODUCTO - BOMBILLA PARA MATE]**: Se agregó **Bombilla para Mate** (`id: 77`, $1.500) en `data.tsx` dentro de la categoría `"Acero / Aluminio"`:
    - **Imagen principal**: `/product/BombillaMate.jpeg` (abanico con variedad de colores).
    - **Ficha técnica (`details`)**: Metálica con resorte desmontable de fácil limpieza, gran surtido de colores disponibles.

- **08/10/2026 - Incorporación de Vaso Quencher Sublimable 1,2L:**
  - **[NUEVO PRODUCTO - ACERO / ALUMINIO]**: Se agregó el **Vaso Quencher Sublimable 1,2L** (`id: 78`, $19.000) en [`data.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/data.tsx) dentro de la categoría `"Acero / Aluminio"`:
    - **Imagen principal**: `/product/Vaso Quencher  Sublimable 1,2L-3.jpeg` (100% Sublimable).
    - **Variantes interactivas**:
      - *100% Sublimable* (`/product/Vaso Quencher  Sublimable 1,2L-3.jpeg`)
      - *Pico Intercambiable* (`/product/Vaso Quencher  Sublimable 1,2L-1.jpeg`)
      - *Tapa a Rosca* (`/product/Vaso Quencher  Sublimable 1,2L-2.jpeg`)
    - **Ficha técnica (`details`)**: Capacidad 1,2 L (1200 ml), acero inoxidable de doble pared con retención térmica frío/calor, tapa a rosca hermética con pico intercambiable, manija ergonómica reforzada e incluye sorbete.

- **15/10/2026 - Incorporación de Papel Especial Tatufan:**
  - **[NUEVO PRODUCTO - PAPELES ESPECIALES]**: Se agregó **Papel Especial Tatufan** (`id: 79`, $3.400 por hoja/juego) en [`data.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/data.tsx) dentro de la categoría `"Papeles especiales"`:
    - **Imagen principal**: `/product/PapelEspecialTatufan.jpeg` (portada oficial Tatufan by Art-Jet).
    - **Variante**: *Hoja A4* (`/product/PapelEspecialTatufan.jpeg`, $3.400).
    - **Ficha técnica (`details`)**: Formato A4, marca Art-Jet. Contenido del juego: (1) hoja imprimible con tinta al agua / inkjet + (1) hoja de transferencia para tatuajes temporales. Diseñado para aplicar con agua sobre la piel.
  - **[FILTRADO COMPATIBLE]**: Se actualizó la lógica en [`ProductsContent.tsx`](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/app/products/ProductsContent.tsx) para asegurar que el producto aparezca tanto en el filtro `"Papeles especiales"` como de forma complementaria en `"Insumos para estampar"`.

- **21/10/2026 - Actualización de Precios, Etiquetas Sin Stock y Despliegue en Vercel:**
  - **[PRECIOS TEXTILES]**:
    - **Remera Blanca Algodón Peinado** (`id: 6`): actualizada de $8.700 a **$9.000**.
    - **Remera Niños Algodón Peinado 24.1** (`id: 7`): actualizada de $6.500 a **$7.000**.
    - **Body Bebé Algodón 24.1** (`id: 69`): actualizado de $5.500 a **$6.000**.
  - **[PRECIOS Y SIN STOCK EN ACERO]**:
    - **Termo Botella con Tapa de Bambú 500ml** (`id: 61`): actualizado de $13.900 a **$16.900**.
    - Se incorporó la etiqueta `badge: "Sin Stock"` a los siguientes artículos de la línea de acero inoxidable:
      - **Termo Botella Cordón 500ml** (`id: 59`, $13.900).
      - **Vaso Térmico con Tapa de Acrílico 500ml** (`id: 60`, $13.100).
      - **Termo Taza Térmico** (`id: 62`, $12.900).
      - **Termo Botella Digital Inteligente** (`id: 63`, $11.900).
      - **Botella Térmica Sublimable 500ml** (`id: 64`, $13.500, `stock: null`).
  - **[DEPLOY & CI]**: Sincronización exitosa con GitHub (commit `f557399`) y validación de compilación local y en producción Vercel aprobada con 0 errores de ESLint y Next.js.

- **22/10/2026 - Incorporación de Botellas Deportivas Hoppy:**
  - **[NUEVO PRODUCTO - PLÁSTICO]**: Se agregó **Botella Deportiva Hoppy 750ml** (`id: 80`, $3.600, `/product/Botella Deportiva Hoppy 750ml_1.jpeg`). Categoría: `Plástico`. Con 2 variantes de vista.
  - **[NUEVO PRODUCTO - PLÁSTICO]**: Se agregó **Botella Deportiva Hoppy 400ml** (`id: 81`, $3.000, `/product/Botella deportiva hoppy 400ml_1.jpeg`). Categoría: `Plástico`. Con 2 variantes de vista. Descripción orientada a niños y formato compacto.
  - **[FIX CASE-SENSITIVITY EN PRODUCCIÓN]**: Se corrigió el nombre de archivo de la imagen de la botella de 750ml en `data.tsx` (`Botella deportiva...` → `Botella Deportiva...`). En Windows (localhost) funcionaba por ser case-insensitive, pero en servidores Linux (Vercel/producción) causaba 404 al no coincidir las mayúsculas de "Deportiva" y "Hoppy" con el archivo real en git.

- **07/11/2026 - Incorporación de Contenedor Cuadrado Tipo Taper:**
  - **[NUEVO PRODUCTO - PLÁSTICO]**: Se agregó **Contenedor cuadrado tipo taper Medida 10.5x10.5x7 cm** (`id: 82`, $1.490, `/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.jpeg`) al catálogo en `data.tsx` dentro de la categoría `"Plástico"`.
  - **[VARIANTES INTERACTIVAS & COLORES]**: Se incorporaron 9 variantes interactivas de color y acabado:
    - *Colores Pasteles:* Rosa Pastel, Celeste Pastel, Amarillo Pastel, Salmón Pastel, Lila Pastel.
    - *Colores Fuertes:* Rojo Fuerte, Verde Fuerte, Azul Fuerte.
    - *Línea Especial:* Glitter con gradiente distintivo.
  - **[FICHA TÉCNICA (details)]**: Se documentaron medidas exactas (10.5 x 10.5 x 7 cm), material plástico libre de BPA, tapa hermética a presión y aplicaciones (souvenirs, golosineros, viandas escolares, orden en el hogar).
  - **[CALIDAD & VALIDACIÓN]**: Verificación exitosa de TypeScript (`npx tsc --noEmit`) y ESLint (`next lint`) con 0 advertencias y 0 errores.

- **11/11/2026 - Incorporación de Cepillos de Dientes y Actualización de Precios:**
  - **[NUEVOS PRODUCTOS - PLÁSTICO]**:
    - **Cepillo de dientes GLITTER con envoltorio individual** (`id: 83`, $1.400, `/product/CepilloDeDientesEnvoltorioIndividualGLITTER.jpeg`): Línea Glitter con tubo transparente higiénico, tapa combinada y cerdas suaves infantiles.
    - **Cepillo de dientes luminoso con envoltorio individual + Vaso para cepillos de color** (`id: 84`, $1.100, `/product/CepilloDeDientesLuminoso.jpeg`): Línea Glow en la oscuridad, cerdas blancas suaves y vaso plástico de color (9cm de alto) con 12 opciones de color seleccionables en variantes.
    - **Cepillo de dientes con envoltorio individual + tubo con tapa** (`id: 85`, $1.500, `/product/CepilloDeDientesConEnvoltorioIndividual.jpeg`): Línea estándar con diseño clásico, tubo con tapa y doble protección higiénica.
  - **[ACTUALIZACIÓN DE PRECIOS]**:
    - **Gorra Trucker Adulto** (`id: 9`): actualizado de $3.000 a **$3.100**.
    - **Gorra Trucker Niño** (`id: 10`): actualizado de $2.800 a **$2.900**.
    - **Cubiertos de Polímero Personalizables (Libre de BPA)**: Cuchillo (`id: 20`), Tenedor (`id: 21`) y Cuchara (`id: 22`) actualizados de $365 a **$400** c/u.
  - **[CALIDAD & VALIDACIÓN]**: Normalización de nombres de archivos estáticos (eliminado espacio al final de `CepilloDeDientesConEnvoltorioIndividual.jpeg`), compilación de tipos (`tsc --noEmit`) y linter (`next lint`) con 0 errores y 0 advertencias.

- **17/11/2026 - Incorporación de Medias de Fútbol en Sección Textiles:**
  - **[NUEVO PRODUCTO - TEXTILES]**: Se agregó **Medias de Fútbol** (`id: 86`, $5.500, `/product/MediasFutbol.jpeg`) al catálogo en `data.tsx` dentro de la categoría `"Textiles"`.
  - **[UBICACIÓN & DETALLES]**: `location: "Textiles - Medias"`. Se documentó ficha técnica (`details`) con diseño anatómico y elástico, refuerzo y compresión en zonas clave, ideal para entrenamientos, partidos y personalización.
  - **[CALIDAD & VALIDACIÓN]**: Verificación exitosa de TypeScript (`npx tsc --noEmit`) y ESLint (`npm run lint`) con 0 errores y 0 advertencias.

- **17/12/2026 - Optimización Masiva de Imágenes (Protocolo Vercel Free Tier):**
  - **[CONVERSIÓN A WEBP]**: Se instaló `sharp` como `devDependency` y se convirtieron 185 imágenes de `public/` (`.png`, `.jpg`, `.jpeg`) a formato `.webp` con redimensionamiento máximo (`1600px` general / `1920px` hero-banners) y eliminación de originales pesados.
  - **[EXCEPCIÓN PNG OPTIMIZADO]**: Se mantuvo `/logo con nombre.png` en PNG optimizado (`compressionLevel: 9, palette: true, quality: 85`) para compatibilidad con `ogImage` (WhatsApp/Facebook) e íconos, reduciéndolo de 28.7 KB a 15.1 KB.
  - **[REDUCCIÓN DE PESO]**: El peso total de imágenes en `public/` bajó de **38.84 MB** a **5.39 MB** (**86.1% de reducción**).
  - **[ACTUALIZACIÓN DE REFERENCIAS]**: Se actualizaron 245 rutas en 8 archivos (`config.ts`, `data.tsx`, `app/about/page.tsx`, `app/products/ProductsContent.tsx`, `AboutPreview.tsx`, `CategoryBanners.tsx`, `HeroStatic.tsx`, `MaterialsGrid.tsx`) verificando 248 referencias totales con **0 faltantes**.
  - **[NEXT CONFIG]**: Se configuró `images: { unoptimized: true, remotePatterns: [] }` en [next.config.ts](file:///d:/Proyectos/Locales/DaianaGrabarNosUne/next.config.ts) para servir los `.webp` directo desde CDN sin consumir Transformations ni Cache Writes de Vercel.
  - **[CALIDAD & VALIDACIÓN]**: Verificación exitosa de `npx tsc --noEmit` y `npm run lint` con 0 errores y 0 advertencias.






---

## 🖼️ Protocolo de Optimización de Imágenes (Vercel Free Tier)
> **Objetivo:** Evitar exceder los límites gratuitos de Vercel (`Image Optimization - Cache Writes`, `Transformations` y `Cache Reads`) y reducir drásticamente `Deployment Storage` y `Fast Data Transfer`.

Cuando se solicite optimizar las imágenes del proyecto, ejecutar estos 4 pasos:

1. **Convertir y comprimir imágenes de `public/` a `.webp` (con `sharp`):**
   - Convertir `.png`, `.jpg` y `.jpeg` dentro de `public/` a `.webp` usando `.rotate()`, `.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })` (o `1920` para imágenes de hero/banners grandes) y `.webp({ quality: 80, effort: 5 })` (`82` para hero).
   - **Excepción:** Mantener en `.png` optimizado (`compressionLevel: 9, palette: true, quality: 85`) el logo principal, favicon y/o imagen `ogImage` (WhatsApp/Facebook requieren PNG/JPG para previsualización). No tocar `.svg`.
   - Eliminar los archivos originales pesados (`.png`/`.jpg`/`.jpeg`) ya convertidos (leer con `fs.readFileSync` antes de pasar a `sharp` para evitar bloqueos `EBUSY` en Windows).

2. **Actualizar referencias en el código:**
   - Buscar en `app/`, `components/`, `data/`, `config.*`, etc. todas las rutas que apunten a los archivos convertidos y cambiar su extensión a `.webp`.
   - Verificar mediante script que todas las rutas de imágenes referenciadas existan en `public/` (`0` faltantes).

3. **Desactivar optimización on-demand en `next.config.*`:**
   - Agregar `unoptimized: true` dentro de `images` en `next.config.ts` / `next.config.mjs` (manteniendo `remotePatterns` si existen).
   - De este modo `<Image>` sigue funcionando con *lazy loading*, `priority` y sin CLS, pero sirve los `.webp` pre-optimizados directo desde la CDN estática de Vercel con **0 Transformations** y **0 Cache Writes**.

4. **Verificación y regla a futuro:**
   - Ejecutar `npx tsc --noEmit` y confirmar `0` errores.
   - **Regla permanente:** Toda imagen nueva que se agregue a `public/` debe subirse ya optimizada en `.webp` (idealmente < 250–300 KB).
