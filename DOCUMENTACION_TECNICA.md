# Documentación Técnica — Grabar Nos Une

**Fecha de Última Actualización:** 17/12/2026
**Versión del Proyecto:** 4.0 (Optimización masiva de imágenes a WebP y configuración `unoptimized: true` para Vercel Free Tier)


---

## Visión General

Este documento detalla la arquitectura técnica, estructura de carpetas y propósito de los archivos del proyecto **Grabar Nos Une** (antes PlantillaProducto). El sitio es una landing page comercial con catálogo de productos, construida sobre **Next.js 15** (App Router) con una arquitectura **Config-Driven**: los colores, textos, imágenes y datos se centralizan en `config.ts` y `data.tsx`, permitiendo adaptar el sitio a cualquier cliente sin tocar componentes.

### Tech Stack

| Tecnología | Uso |
|---|---|
| **Next.js 15** (App Router) | Framework principal |
| **TypeScript** | Tipado estático |
| **Tailwind CSS 3** | Estilos utility-first |
| **Framer Motion** | Animaciones de entrada (FadeIn) |
| **Lucide React** | Iconos vectoriales |

---

## Estructura del Proyecto

```
/
├── app/                           # App Router (rutas y páginas)
│   ├── layout.tsx                 # Layout raíz (Navbar, Header, Footer, fondos)
│   ├── page.tsx                   # Home (8 secciones: Hero → Testimonios)
│   ├── globals.css               # @tailwind, @font-face Brizel, CSS variables
│   ├── about/page.tsx            # Quiénes Somos
│   ├── contact/page.tsx          # Contacto (WhatsApp-First)
│   └── products/page.tsx         # Catálogo de productos
│
├── components/                    # Componentes React
│   ├── cards/
│   │   └── ProductCard.tsx       # Tarjeta de producto (usa <Image> de Next.js)
│   ├── layout/
│   │   ├── Navbar.tsx            # Barra inferior "Nucleus Design" (pastilla flotante)
│   │   ├── Header.tsx            # Logo superior (aparece al scrollear)
│   │   └── Footer.tsx            # Pie premium con glassmorphism + glow dorado
│   ├── sections/
│   │   ├── HeroStatic.tsx        # Hero estático con logo + botones CTA
│   │   ├── MaterialsGrid.tsx     # Grilla "Materiales & Insumos" (8 categorías simétricas)
│   │   ├── AboutPreview.tsx      # Preview de Quiénes Somos
│   │   ├── CategoryBanners.tsx   # Banners de líneas de trabajo
│   │   ├── BestSellers.tsx       # Catálogo destacado (productos)
│   │   ├── CommercialInfo.tsx    # Info comercial + cupones
│   │   ├── BlogPreview.tsx       # Blog / tutoriales
│   │   └── Testimonials.tsx      # Reseñas de clientes
│   └── ui/
│       ├── button.tsx            # Botón reutilizable (4 variantes)
│       ├── card.tsx              # Card base reutilizable
│       ├── FadeIn.tsx            # Wrapper de animación (framer-motion)
│       └── separador.tsx         # Línea decorativa entre secciones
│
├── public/                        # Archivos estáticos
│   ├── logo con nombre.png       # Logo corporativo optimizado (header, footer, og:image)
│   ├── textura para fondo.webp   # Textura de rodillo (fondo del tema activo)
│   ├── grabar nos une palabra repetida textura.webp # Textura para tarjetas (Hero)
│   ├── fonts/Brizel.ttf          # Tipografía de marca artesanal
│   ├── product/                  # Imágenes reales de productos optimizadas en .webp
│   └── assets/
│       ├── grabar_about.webp
│       ├── banner_papeles.webp
│       └── Taza8k.webp
│
├── config.ts                     # [CRÍTICO] Configuración global del sitio
├── data.tsx                      # [CRÍTICO] Datos del sitio (productos, testimonios, menú)
├── types/
│   └── index.ts                  # Interfaces TypeScript (Product, Testimonial, NavItem, etc.)
├── tailwind.config.ts            # Extensión de Tailwind (colores, fuentes)
├── next.config.ts                # Configuración de Next.js
├── tsconfig.json                 # Configuración de TypeScript
└── MEMORIA_IA.md                 # Bitácora de cambios histórica
```

---

## Arquitectura Clave

### Sistema de Configuración (Config-Driven)

Todo el aspecto visual del sitio se controla desde el objeto `siteConfig.theme` en `config.ts`:

| Propiedad | Valor actual | Uso |
|---|---|---|
| `primaryColor` | `#71007A` | Púrpura de marca, botones, acentos |
| `backgroundCard` | `rgba(255,255,255,0.85)` | Fondo de tarjetas y paneles |
| `backgroundFooter` | `#1A0A1D` | Fondo oscuro del pie de página |
| `backgroundImage` | `/textura para fondo.png` | Textura de rodillo artesanal |

Los valores se inyectan como CSS variables en `<body>` desde `layout.tsx` y se consumen via `var(--primary-color)`, `var(--card-bg)`, etc.

### Layout Raíz (`app/layout.tsx`)

```
<html lang="es">
  <body>
    <!-- Capa 1: Fondo sólido (color del tema) -->
    <div class="fixed inset-0 -z-50" />

    <!-- Capa 2: Textura/imagen (opacidad 7% para PURPLE_CRAFT, 15% otros) -->
    <div class="fixed inset-0 -z-40" />

    <Header />       ← Logo superior flotante
    <Navbar />       ← Barra inferior "Nucleus" flotante (fixed z-50)
    {children}       ← Contenido de cada ruta (usa animaciones Framer Motion)
    <Footer />       ← Pie premium con glassmorphism
  </body>
</html>
```

### Contextos de Apilamiento (Stacking Context) y Modales (Portals)
Dado que `{children}` usa componentes `FadeIn` (framer-motion) que inyectan transformaciones CSS (`transform`, `opacity`), se crea un **contexto de apilamiento local**. Si un modal con `fixed z-[999]` se renderiza dentro de este árbol, el `<Navbar />` (hermano de `{children}` pero fuera de su contexto) podría solaparse si está fijo abajo. 
Por eso, todos los modales (`ProductModal`, `GuideModal`) **DEBEN renderizarse usando `createPortal(..., document.body)`**. Esto ancla el modal directamente a la raíz del DOM, evitando recortes o solapamientos con el navbar y header.

### Data Flow

1. **`config.ts`** → define identidad, tema activo, logos, contacto, redes, horarios, SEO
2. **`data.tsx`** → importa `config.ts`, define productos, testimonios, menú, blog
3. **Componentes** → importan `config.ts` y `data.tsx` para renderizar
4. **Cambiar un texto o precio** → se modifica en `data.tsx`
5. **Cambiar un color o logo** → se modifica en `config.ts`

---

## Detalle de Páginas

### Home (`/`)

La landing page se compone de 8 secciones en este orden:

1. **HeroStatic** → Logo grande + botones "Hace tu consulta" y "Ver productos"
2. **MaterialsGrid** → Grilla de "Materiales & Insumos" (8 categorías simétricas 4x2 en Desktop)
3. **AboutPreview** → Tarjeta glassmorphism con imagen + descripción de la marca
4. **CategoryBanners** → Dos banners grandes que enlazan a colecciones
5. **BestSellers** → Grid de `ProductCard` con botón WhatsApp por producto
6. **CommercialInfo** → Info comercial + código de descuento
7. **BlogPreview** → Cards de artículos del blog
8. **Testimonials** → Reseñas de clientes con estrellas y avatares de iniciales

Entre cada sección se intercala un `<Separador />` decorativo.

### Productos (`/products`)

Catálogo completo que renderiza `ProductCard` para cada entrada de `productsData` en `data.tsx`. Cada tarjeta tiene un botón que genera un link dinámico a WhatsApp con el mensaje _"Hola, me interesa el producto: [Nombre]"_.

### Quiénes Somos (`/about`)

Página informativa con imagen de la marca + texto de historia y pilares.

### Contacto (`/contact`)

Página **WhatsApp-First**: el formulario redirige directamente a WhatsApp con el mensaje predefinido. Incluye cards de contacto (email, teléfono, ubicación, redes) generados desde `config.ts`.

---

## Componentes por Categoría

### `components/layout/` (Estructurales)
| Componente | Descripción |
|---|---|
| `Navbar.tsx` | Barra inferior flotante "The Nucleus Design" con efecto de anillo y centrado absoluto |
| `Header.tsx` | Logo superior que aparece al scrollear hacia arriba |
| `Footer.tsx` | Pie de página con glassmorphism oscuro, glow dorado radial, datos de contacto y horarios |

### `components/sections/` (Secciones de página)
| Componente | Descripción | Usado en |
|---|---|---|
| `HeroStatic.tsx` | Hero estático con logo, descripción y botones CTA | Home |
| `MaterialsGrid.tsx` | Grilla de 8 categorías de materiales y acoplamiento simétrico (4x2 en Desktop) | Home |
| `AboutPreview.tsx` | Preview de Quiénes Somos con imagen | Home |
| `CategoryBanners.tsx` | Banners de líneas de trabajo | Home |
| `BestSellers.tsx` | Grid de productos destacados con WhatsApp | Home |
| `CommercialInfo.tsx` | Info comercial y cupones | Home |
| `BlogPreview.tsx` | Cards de blog/tutoriales | Home |
| `Testimonials.tsx` | Reseñas de clientes | Home |

### `components/cards/` (Tarjetas)
| Componente | Descripción |
|---|---|
| `ProductCard.tsx` | Tarjeta de producto con imagen, título, precio, stock y botón WhatsApp |

### `components/ui/` (Atómicos)
| Componente | Descripción |
|---|---|
| `button.tsx` | Botón reutilizable con variantes (primary modificado para usar bg-primary y hover effect). |
| `card.tsx` | Card base reutilizable con estilo consistente |
| `FadeIn.tsx` | Wrapper de animación fade-in con framer-motion |
| `separador.tsx` | Línea decorativa con gradiente entre secciones |
| `ProductModal.tsx` | Modal Premium de 2 columnas renderizado vía `createPortal` en `document.body` (z-[9999]). Maneja selección de variantes, visualización de `product.details` y descarga directa de plantillas en PDF (`downloadableTemplates`). |
| `GuideModal.tsx` | (NUEVO) Modal para artículos y tutoriales, renderizado vía `createPortal` para evitar conflictos de z-index con Navbars fijos. |

---

## Tipografía

| Rol | Fuente | Clase Tailwind |
|---|---|---|
| Cuerpo general | **Urbanist** (Google Fonts) | `font-body` |
| Títulos de alto impacto | **Outfit** (Google Fonts) | `font-display` |
| Títulos modernos/geométricos | **Montserrat** (Google Fonts) | `font-alt` |
| Tipografía de marca artesanal | **Brizel** (cargada localmente) | `font-brizel` |

Las fuentes de Google se cargan mediante `next/font/google` en `layout.tsx` y se inyectan como CSS variables (`--font-urbanist`, `--font-outfit`, `--font-montserrat`). La fuente Brizel se carga via `@font-face` en `globals.css`.

---

## Archivos Clave

### `config.ts` — Identidad y Temas
Define: nombre del sitio, tipografía, tema visual (colores, fondos, texturas), logos, SEO, contacto (email, WhatsApp), redes sociales y horarios. **Es el único archivo que necesitás tocar para cambiar la identidad completa del sitio.**

### `data.tsx` — Contenido
Define: menú de navegación, productos del catálogo, testimonios, datos de contacto (generados desde `config.ts`), horarios y artículos del blog.

### `tailwind.config.ts` — Sistema de Diseño
Extiende Tailwind con: fuentes personalizadas (`font-body`, `font-display`, `font-alt`, `font-brizel`), paleta de colores (`primary`, `gold`, `darkBg`, `glass`) y gradientes predefinidos.

---

## Convenciones de Desarrollo

1. **Componentes**: `PascalCase.tsx`. Páginas: `page.tsx` (convención de Next.js App Router).
2. **Estilos**: Utility-first con Tailwind CSS. No usar CSS modules ni archivos `.css` adicionales.
3. **Imágenes**: Usar siempre `<Image />` de `next/image` con rutas relativas a `/public/`.
4. **Iconos**: Importar desde `lucide-react`.
5. **Animaciones**: Usar `<FadeIn />` para efectos de entrada. Evitar framer-motion directo.
6. **Tema**: No hardcodear colores. Usar siempre `siteConfig.theme.*` o las CSS variables (`--primary-color`, `--card-bg`, `--card-title`, etc.).
7. **Idioma**: Código y comentarios en español.
8. **Separación**: Datos en `data.tsx`, estilos en Tailwind/variables CSS, componentes puramente presentacionales.

---

## Flujo de Despliegue

El proyecto está configurado para desplegarse en **Vercel** o **Render** desde la rama `main`.

**Comandos útiles:**

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo local |
| `npm run build` | Compilación para producción |
| `npm run start` | Servir build local de producción |
| `npm run lint` | Verificar errores de código |

---

## Catálogo de Productos — Categorías Activas

El catálogo en `data.tsx` usa el campo `category` para el filtrado estricto por `product.category` en `ProductsContent.tsx`. Las categorías válidas son:

| Categoría (`category`) | Descripción | Ejemplos de productos |
|---|---|---|
| `"Textiles"` | Prendas sublimables o estampables | Remeras, gorras (trucker, gabardina, prelavada), buzos, camperas, medias, medias de fútbol |
| `"Polímero"` | Artículos plásticos con recubrimiento polimérico | Mates, tazas plásticas, jarros, cubiertos, rompecabezas, llaveros |
| `"Cerámica"` | Tazas de cerámica — **3 productos separados** | **Cerámica Nacional** (id: 2, $3.100, sin stock) \| **Taza Orca** (id: 66, $3.500) \| **Taza AAA Premium** (id: 67, $3.100, badge Triple AAA) \| Glitter \| Perlada \| Mágica \| Interior Color |
| `"Insumos"` | Consumibles para el proceso de sublimación | Papel Art-Jet, tintas, Holofan, Winky Paper |
| `"Papeles especiales"` | Papeles y films para aplicaciones específicas | Papel Especial Tatufan (tatuajes temporales A4) |
| `"Plástico"` | Artículos plásticos de bazar y souvenirs | Vasos, botellas, luncheras, contenedores tipo taper, cepillos de dientes infantiles, kit de masas |
| `"Acero / Aluminio"` | Artículos de acero inoxidable, metal y aluminio | Termos, botellas térmicas, vaso térmico, bombillas para mate |
| `"Madera"` | Artículos de MDF y madera | *(sin productos activos aún)* |

> **Regla de oro:** Si se agrega un producto nuevo, su campo `category` DEBE coincidir exactamente con uno de los valores de la tabla anterior (respetando mayúsculas, tildes y espacios). El filtrado es estricto.

---

## Issues Conocidos

- **Nombres de archivos con espacios**: Varios PNGs en `public/` tienen espacios en sus nombres (ej: `logo con nombre.png`). Funciona pero puede causar issues en algunos servidores web o herramientas de build.
- **`metadataBase` no configurada**: El build de Next.js genera un warning por falta de `metadataBase` en `layout.tsx`. Las URLs de Open Graph se resuelven con `http://localhost:3000`. Pendiente configurar con la URL de producción real.
