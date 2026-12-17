import { HomeIcon, Store, Users, Mail, MapPin, Facebook, Instagram, Phone } from "lucide-react";
import { siteConfig } from "./config";
import type { NavItem, Product, Testimonial, ContactItem, BusinessHour, BlogPost } from "./types";

export const itemsNavbar: NavItem[] = [
    {
        id: 1,
        title: "Inicio",
        icon: <HomeIcon size={25} strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "Productos",
        icon: <Store size={25} strokeWidth={1} />,
        link: "/products",
    },
    {
        id: 3,
        title: "Quiénes Somos",
        icon: <Users size={25} strokeWidth={1} />,
        link: "/about",
    },
    {
        id: 4,
        title: "Contacto",
        icon: <Mail size={25} strokeWidth={1} />,
        link: "/contact",
    },
];

export const productsData: Product[] = [
    {
        id: 1,
        title: "Papel de Sublimación Art-Jet",
        location: "Insumos - Secado Rápido (A3 / A4)",
        description: "Resma de papel de sublimación premium marca Art-Jet de 100g. Disponible en formatos A3 y A4. Máxima transferencia de color y secado extra rápido.",
        image: "/product/AgregarEnPlacaDePapelSublimar.webp",
        category: "Insumos",
        stock: 35,
        website: "/contact",
        price: "Consultar",
        variants: [
            {
                colorName: "Portada",
                colorCode: "#71007A",
                image: "/product/AgregarEnPlacaDePapelSublimar.webp",
            },
            {
                colorName: "Formato A4",
                colorCode: "#ec4899",
                image: "/product/PapelA4.webp",
            },
            {
                colorName: "Formato A3",
                colorCode: "#a855f7",
                image: "/product/PapelA3.webp",
            },
        ],
    },
    {
        id: 68,
        title: "Papel Tricapa Art-Jet",
        location: "Insumos - Papel Tricapa (A4 / A3)",
        description: "Papel Tricapa Art-Jet x 100 hojas de secado rápido y alta transferencia para sublimación. Disponible en formatos A4 y A3. Su tecnología de tres capas brinda colores más vivos, negros profundos y excelente nitidez.",
        image: "/product/PapelTricapa.webp",
        category: "Insumos",
        stock: 30,
        website: "/contact",
        price: "$14.000 / $28.000",
        variants: [
            {
                colorName: "Formato A4 x 100 Hojas",
                colorCode: "#71007A",
                image: "/product/Art-JetA4100Hojas.webp",
                price: 14000,
            },
            {
                colorName: "Formato A3 x 100 Hojas",
                colorCode: "#a855f7",
                image: "/product/Art-JetA3100Hojas.webp",
                price: 28000,
            },
        ],
    },
    {
        id: 2,
        title: "Taza de Cerámica Nacional",
        location: "Cerámica - Nacional",
        description: "Taza de cerámica nacional extra blanca con recubrimiento polimérico. Brillo duradero y resistente al microondas. Ideal para sublimación de alta definición.",
        image: "/product/taza_orca.webp",
        category: "Cerámica",
        stock: null,
        website: "/contact",
        price: 3100,
        guideSlug: "guia-sublimar-tazas-ceramica",
        variants: [
            {
                colorName: "Muestra Sublimada",
                colorCode: "#71007A",
                image: "/GrabarTaza.webp",
            }
        ]
    },
    {
        id: 66,
        title: "Taza Orca",
        location: "Cerámica - Taza Orca",
        description: "Taza Orca de cerámica extra blanca de alta calidad. Recubrimiento polimérico original de máxima nitidez, resistente al microondas y al lavavajillas.",
        image: "/product/taza_orca.webp",
        category: "Cerámica",
        stock: 30,
        website: "/contact",
        price: 3900,
        guideSlug: "guia-sublimar-tazas-ceramica",
        variants: [
            {
                colorName: "Muestra Sublimada",
                colorCode: "#71007A",
                image: "/GrabarTaza.webp",
            }
        ]
    },
    {
        id: 67,
        title: "Taza AAA Premium",
        location: "Cerámica - Premium Importada",
        description: "Taza de cerámica importada triple AAA. La más alta calidad del mercado: superficie extra blanca y lisa, recubrimiento polimérico de máxima densidad y resultado de sublimación sin igual.",
        image: "/product/taza_orca.webp",
        category: "Cerámica",
        stock: 30,
        website: "/contact",
        price: 3600,
        guideSlug: "guia-sublimar-tazas-ceramica",
        badge: "Triple AAA",
        variants: [
            {
                colorName: "Muestra Sublimada",
                colorCode: "#71007A",
                image: "/GrabarTaza.webp",
            }
        ]
    },
    {
        id: 3,
        title: "Tintas de Sublimación",
        location: "Tintas - Alta Densidad",
        description: "Colores intensos, negros puros y fórmula fluida que cuida y protege tus cabezales.",
        image: "/product/TintaSublimar.webp",
        category: "Insumos",
        stock: 12,
        website: "/contact",
        price: "Consultar",
    },
    {
        id: 4,
        title: "Remera Spun Adulto",
        location: "Textiles - Spun Premium",
        description: "Remera blanca de spun (100% poliéster tacto algodón). Costuras reforzadas, ideal para sublimación de alta definición.",
        image: "/product/RemeraBlancaSpun.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 6900,
        variants: [
            {
                colorName: "Remera Blanca Spun",
                colorCode: "#ffffff",
                image: "/product/RemeraBlancaSpun.webp",
            },
            {
                colorName: "Especificación Técnica Sublimación",
                colorCode: "#71007A",
                image: "/TipoRemeraParaSublimar.webp",
            }
        ]
    },
    {
        id: 5,
        title: "Remera Spun Niño",
        location: "Textiles - Spun Premium",
        description: "Remera infantil blanca de spun. Suave al tacto y lista para sublimar con colores vivos y duraderos.",
        details: `Características:
• Confeccionada en Spun 100% Poliéster (Tacto extra suave imitación algodón)
• Especialmente diseñada para sublimación de alta definición (colores vívidos y duraderos)
• Costuras reforzadas e hilo de alta resistencia

TABLA DE TALLES NIÑOS (ANCHO x LARGO):
• Talle 4: 30 cm Ancho | 42 cm Largo
• Talle 6: 34 cm Ancho | 44 cm Largo
• Talle 8: 36 cm Ancho | 49 cm Largo
• Talle 10: 38 cm Ancho | 52 cm Largo
• Talle 12: 40 cm Ancho | 54 cm Largo

* Las medidas corresponden a la prenda tomada de frente (ancho de axila a axila y largo desde el cuello/hombro al bajo).`,
        image: "/product/RemeraSpunPremiumNiño.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 3200,
        variants: [
            {
                colorName: "Remera Blanca Spun Niño",
                colorCode: "#ffffff",
                image: "/product/RemeraSpunPremiumNiño.webp",
            },
            {
                colorName: "Tabla de Talles Niños",
                colorCode: "#71007A",
                image: "/TallesNiños.webp",
            }
        ]
    },
    {
        id: 76,
        title: "Remera Modal Premium Niño",
        location: "Textiles - Modal Premium",
        description: "Remera infantil blanca de modal premium. Suave al tacto y lista para sublimar con colores vivos y duraderos.",
        details: `Características:
• Confeccionada en Modal Premium (Tacto extra suave imitación algodón)
• Especialmente diseñada para sublimación de alta definición (colores vívidos y duraderos)
• Costuras reforzadas e hilo de alta resistencia

TABLA DE TALLES NIÑOS (ANCHO x LARGO):
• Talle 4: 30 cm Ancho | 42 cm Largo
• Talle 6: 34 cm Ancho | 44 cm Largo
• Talle 8: 36 cm Ancho | 49 cm Largo
• Talle 10: 38 cm Ancho | 52 cm Largo
• Talle 12: 40 cm Ancho | 54 cm Largo

* Las medidas corresponden a la prenda tomada de frente (ancho de axila a axila y largo desde el cuello/hombro al bajo).`,
        image: "/product/RemeraModalNiñoBlanca.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 4200,
        variants: [
            {
                colorName: "Remera Blanca Modal Premium Niño",
                colorCode: "#ffffff",
                image: "/product/RemeraModalNiñoBlanca.webp",
            },
            {
                colorName: "Tabla de Talles Niños",
                colorCode: "#71007A",
                image: "/TallesNiños.webp",
            }
        ]
    },
    {
        id: 6,
        title: "Remera Manga Corta Adulto Algodón",
        location: "Textiles - Algodón Peinado",
        description: "Remera de algodón 100% peinado premium con limpieza de cuello. Ideal para serigrafía, vinilo textil, DTG, DTF e impresión digital.",
        details: `Características:

100% Algodón

Con Limpieza De Cuello

Superficie fácil de trabajar y fibra media.

Mayor durabilidad y resistencia.

Tacto rústico, fuerte y un brillo que destaca.

Ideal para Serigrafía, Vinilo Textil, DTG, DTF e Impresión Digital.

Las medidas corresponden A LA PRENDA, están tomadas de frente, de lado a lado. No corresponde al contorno. 

Recuerde que todas las medidas pueden tener una variación de 2/3 centímetros debido a las máquinas de corte.

El ancho se mide de axila a axila. Justo de la costura de debajo de una manga a la otra. El largo se toma desde el borde del cuello hasta el bajo de la camiseta, intentando mantener la regla/metro lo más recta posible.

INSTRUCCIONES DE LAVADO:

Lavar a 30° máximo | No usar Lavandina | No centrifugar | Plancha a temp. Máx. 150° | Secar colgado | Lavar con colores similares | Lavar del revés.

Cuida tus prendas. Lávalas con agua fría o tibia utilizando el ciclo suave del lavarropas con un detergente para todo tipo de ropas. Utiliza un suavizante. Este paso es indispensable ya que acondiciona las fibras de las telas, suaviza al tacto y disminuye la estática. Además, alarga la vida útil de tus prendas.`,
        image: "/product/PeinadoTotoColores.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 9000,
        variants: [
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/remera algodon peinado blanco.webp",
            },
            {
                colorName: "Negro",
                colorCode: "#000000",
                image: "/product/remera algodon peinado negro.webp",
            },
            {
                colorName: "Azul Francia",
                colorCode: "#0047ab",
                image: "/product/remera algodon peinado azul francia.webp",
            },
            {
                colorName: "Celeste",
                colorCode: "#38bdf8",
                image: "/product/PeinadoCeleste.webp",
            },
            {
                colorName: "Lavanda",
                colorCode: "#b57edc",
                image: "/product/remera algodon peinado lavanda.webp",
            },
            {
                colorName: "Amarillo",
                colorCode: "#facc15",
                image: "/product/remera algodon peinado amarillo.webp",
            },
            {
                colorName: "Bordó",
                colorCode: "#800020",
                image: "/product/remera algodon peinado bordo.webp",
            },
            {
                colorName: "Chocolate",
                colorCode: "#5c3a21",
                image: "/product/remera algodon peinado chocolate.webp",
            },
            {
                colorName: "Naranja",
                colorCode: "#f97316",
                image: "/product/remera algodon peinado naranja.webp",
            },
            {
                colorName: "Natural",
                colorCode: "#f5f5dc",
                image: "/product/remera algodon peinado natural.webp",
            },
            {
                colorName: "Rojo",
                colorCode: "#dc2626",
                image: "/product/remera algodon peinado rojo.webp",
            },
            {
                colorName: "Rosado",
                colorCode: "#f472b6",
                image: "/product/remera algodon peinado rosado.webp",
            },
            {
                colorName: "Verde Benetton",
                colorCode: "#008f39",
                image: "/product/remera algodon peinado verde benetton.webp",
            },
            {
                colorName: "Verde Inglés",
                colorCode: "#1e4620",
                image: "/product/remera algodon peinado verde ingles.webp",
            },
            {
                colorName: "Verde Militar",
                colorCode: "#4b5320",
                image: "/product/remera algodon peinado verde militar.webp",
            },
            {
                colorName: "Tabla de Talles Adultos",
                colorCode: "#71007A",
                image: "/product/TABLA DE TALLES ADULTOS UNISEX.webp",
            }
        ]
    },
    {
        id: 7,
        title: "Remera Manga Corta Niño Algodón",
        location: "Textiles - Algodón Peinado 24.1",
        description: "Remera infantil de algodón 100% peinado 24.1 premium. Confección reinforced y cuello resistente para resistir el uso diario.",
        details: `Características:
• Confeccionada en 100% Algodón Peinado 24.1 de máxima calidad
• Cuello reforzado y confección ideal para uso infantil diario
• Excelente superficie para Estampado, Vinilo Textil, DTF, DTG y Serigrafía

TABLA DE TALLES NIÑOS (ANCHO x LARGO):
• Talle 4: 30 cm Ancho | 42 cm Largo
• Talle 6: 34 cm Ancho | 44 cm Largo
• Talle 8: 36 cm Ancho | 49 cm Largo
• Talle 10: 38 cm Ancho | 52 cm Largo
• Talle 12: 40 cm Ancho | 54 cm Largo

* Medidas tomadas de frente sobre la prenda plana (ancho de axila a axila y largo desde el hombro).`,
        image: "/product/remera niño algodon peinado 24.1.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 7000,
        variants: [
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/remera niño algodon peinado 24.1.webp",
            },
            {
                colorName: "Negro",
                colorCode: "#000000",
                image: "/product/remera niño algodon peinado 24.1 negro.webp",
            },
            {
                colorName: "Tabla de Talles Niños",
                colorCode: "#71007A",
                image: "/TallesNiños.webp",
            }
        ]
    },
    {
        id: 69,
        title: "Body Bebé Algodón 24.1",
        location: "Textiles - Bebé (Algodón 24.1)",
        description: "Body para bebé manga corta confeccionado en 100% algodón peinado 24.1 de máxima suavidad y confort. Cuello americano y broches metálicos reforzados en entrepierna. Ideal para estampado, vinilo textil, DTF o bordado.",
        details: `Características:
• 100% Algodón Peinado 24.1 (Tacto extra suave e hipoalergénico)
• Confección reforzada y broches metálicos
• Ideal para Estampado, Vinilo Textil, DTF, DTG y Bordado

TABLA DE TALLES (ANCHO x LARGO):
• Talle 0 (Recién nacido)
• Talle 1 (0 a 3 meses): 19 cm Ancho | 31 cm Largo
• Talle 2 (3 a 6 meses): 21 cm Ancho | 34 cm Largo
• Talle 3 (6 a 9 meses): 23 cm Ancho | 36 cm Largo
• Talle 4 (9 a 12 meses): 25 cm Ancho | 38 cm Largo
• Talle 5 (12 a 18 meses): 26 cm Ancho | 40 cm Largo
• Talle 6 (18 a 24 meses): 28 cm Ancho | 43 cm Largo

* Las medidas corresponden a la prenda tomada de frente (ancho de axila a axila y largo total).`,
        image: "/product/BodyBlancoNegro.webp",
        category: "Textiles",
        stock: 40,
        website: "/contact",
        price: 6000,
        variants: [
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/BodyBlancoNegro.webp",
                price: 5500,
            },
            {
                colorName: "Negro",
                colorCode: "#000000",
                image: "/product/BodyBlancoNegro.webp",
                price: 5500,
            }
        ]
    },
    {
        id: 8,
        title: "Remera Algodón Talle Especial",
        location: "Textiles - Algodón Peinado",
        description: "Remera de algodón peinado en talles especiales. Excelente caída, calce cómodo y costuras reforzadas.",
        image: "/product/RemeraTalleEspecial.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 9650,
        variants: [
            {
                colorName: "Tabla de Talles y Medidas",
                colorCode: "#22c55e",
                image: "/ComoTomarMedidasRemeras.webp",
            },
            {
                colorName: "Catálogo de Confección",
                colorCode: "#a855f7",
                image: "/CatalogoRemeras.webp",
            }
        ]
    },
    {
        id: 9,
        title: "Gorra Trucker Adulto",
        location: "Gorras - Accesorios",
        description: "Gorra trucker para adulto con frente espumado blanco y red de color. Hebilla regulable trasera. Excelente terminación.",
        image: "/product/TipoDeGorras.webp",
        category: "Textiles",
        stock: 45,
        website: "/contact",
        price: 3100,
    },
    {
        id: 10,
        title: "Gorra Trucker Niño",
        location: "Gorras - Accesorios",
        description: "Gorra trucker infantil con frente espumado ideal para sublimar y personalizar. Red semirrígida y broche regulable.",
        image: "/product/TipoDeGorras.webp",
        category: "Textiles",
        stock: 25,
        website: "/contact",
        price: 2900,
    },
    {
        id: 11,
        title: "Gorra Prelavada Gastada",
        location: "Gorras - Accesorios",
        description: "Gorra de gabardina prelavada con efecto gastado vintage. Hebilla metálica regulable. Calidad premium y estilo informal.",
        image: "/product/GorrasTodosColores.webp",
        category: "Textiles",
        stock: 15,
        website: "/contact",
        price: 5800,
        variants: [
            {
                colorName: "Gris Oscura",
                colorCode: "#374151",
                image: "/product/GorraGrisOscura.webp",
            },
            {
                colorName: "Verde y Gris",
                colorCode: "linear-gradient(135deg, #15803d 50%, #9ca3af 50%)",
                image: "/product/GorraVerdeMediaGris.webp",
            },
        ],
    },
    {
        id: 12,
        title: "Buzo Cuello Redondo",
        location: "Textiles - Abrigo",
        description: "Buzo clásico de cuello redondo en frisa premium. Ideal para bordado y vinilo textil directo. Puños y cintura con elastano.",
        image: "/product/BuzoNegro.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 21000,
        badge: "Liquidación Invierno -20%",
    },
    {
        id: 13,
        title: "Buzo Canguro con Capucha",
        location: "Textiles - Abrigo",
        description: "Buzo de abrigo con capucha y bolsillo frontal canguro. Confeccionado en frisa de alta calidad, muy abrigado y de tacto suave. Consultá disponibilidad de modelos con capucha.",
        image: "/product/buzo canguro con capucha frisa invisible.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 23000,
        badge: "Liquidación Invierno -20%",
    },
    {
        id: 14,
        title: "Campera Frisa Invisible",
        location: "Textiles - Abrigo Premium",
        description: "Campera de abrigo confeccionada en frisa invisible de algodón premium con capucha, cierre metálico reforzado y bolsillos frontales. Calidad superior y excelente terminación.",
        image: "/product/Camperafrizainvisible.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 24490,
        badge: "Liquidación Invierno -20%",
    },

    {
        id: 16,
        title: "Taza de Polímero (Plástica)",
        location: "Polímero - Tazas Plásticas",
        description: "Taza plástica de polímero irrompible con base personalizable. Podés continuar el diseño por todo el cuerpo. Ideal para escuelas y cumpleaños infantiles, con encastre (no necesita conformador)",
        image: "/product/TazaPolimeroRecta.webp",
        category: "Polímero",
        stock: 50,
        website: "/contact",
        price: 1650,
    },
    {
        id: 17,
        title: "Taza Mimo (Polímero Kawaii)",
        location: "Polímero - Tazas Especiales",
        description: "Taza plástica de polímero con asa doble en forma de corazón y diseño kawaii (gatito o similar). Perfecta para regalo de cumpleaños o día de los enamorados. Muy instagrameable.",
        image: "/product/TazaGatito.webp",
        category: "Polímero",
        stock: 8,
        website: "/contact",
        price: 2700,
        variants: [
            {
                colorName: "Diseño Kawaii",
                colorCode: "#f472b6",
                image: "/product/TazaGatito.webp",
            },
            {
                colorName: "Rosa Asa Corazón",
                colorCode: "#ec4899",
                image: "/product/TazaRoza.webp",
            }
        ]
    },
    {
        id: 18,
        title: "Mate Sublimable de Polímero",
        location: "Polímero - Mates",
        description: "Mate plástico de polímero premium sublimable con acabado brillante y gran resistencia a golpes. Interior de color a elección. Medidas: Alto 8,5 cm | Diámetro 8 cm.",
        details: `Especificaciones Técnicas Mate Sublimable de Polímero:
• Medidas: Alto 8,5 cm | Diámetro 8 cm
• Material: Polímero virgen 100% sublimable con acabado brillante
• Gran resistencia a golpes y caídas
• Colores de interior disponibles: Rosa, Rojo, Gris, Azul, Negro
• Excelente definición y fidelidad de color al sublimar`,
        image: "/product/Mate Sublimable de Polímero-1.webp",
        category: "Polímero",
        stock: 25,
        website: "/contact",
        price: 4400,
        variants: [
            {
                colorName: "Muestra Sublimada",
                colorCode: "#71007A",
                image: "/product/Mate Sublimable de Polímero-1.webp",
            },
            {
                colorName: "Interior Rosa",
                colorCode: "#f472b6",
                image: "/product/Mate Sublimable de Polímero-2.webp",
            },
            {
                colorName: "Interior Rojo",
                colorCode: "#ef4444",
                image: "/product/Mate Sublimable de Polímero-3.webp",
            },
            {
                colorName: "Interior Gris",
                colorCode: "#6b7280",
                image: "/product/Mate Sublimable de Polímero-4.webp",
            },
            {
                colorName: "Interior Azul",
                colorCode: "#2563eb",
                image: "/product/Mate Sublimable de Polímero-5.webp",
            },
            {
                colorName: "Interior Negro",
                colorCode: "#1f2937",
                image: "/product/Mate Sublimable de Polímero-6.webp",
            },
        ],
    },
    {
        id: 20,
        title: "Cuchillo de Polímero Personalizable",
        location: "Polímero - Utensilios (Libre de BPA)",
        description: "Cuchillo de polímero libre de BPA con acabado brillo espejo. Apto para sublimar y personalizar con diseños o nombres. Seguro para niños y de excelente calidad.",
        image: "/product/CUCHILLO.webp",
        category: "Polímero",
        stock: null,
        website: "/contact",
        price: 400,
        variants: [
            {
                colorName: "Diseño Impreso",
                colorCode: "#374151",
                image: "/product/CUCHILLO.webp",
            },
            {
                colorName: "Especificaciones BPA Free",
                colorCode: "#f472b6",
                image: "/product/especificacion CUCHILLO.webp",
            },
            {
                colorName: "Set de Cubiertos",
                colorCode: "#10b981",
                image: "/product/PLACA PRINCIPAL CUBIERTOS 2.webp",
            },
            {
                colorName: "Demostración de Uso",
                colorCode: "#f59e0b",
                image: "/product/PLACA PRINCIPAL CUBIERTOS.webp",
            }
        ]
    },
    {
        id: 21,
        title: "Tenedor de Polímero Personalizable",
        location: "Polímero - Utensilios (Libre de BPA)",
        description: "Tenedor de polímero libre de BPA con acabado brillo espejo. Ideal para personalizar con nombres y estampados. Resistente y seguro para uso diario.",
        image: "/product/tenedor.webp",
        category: "Polímero",
        stock: null,
        website: "/contact",
        price: 400,
        variants: [
            {
                colorName: "Diseño Impreso",
                colorCode: "#3b82f6",
                image: "/product/tenedor.webp",
            },
            {
                colorName: "Especificaciones BPA Free",
                colorCode: "#f472b6",
                image: "/product/especificacion cubierto.webp",
            },
            {
                colorName: "Set de Cubiertos",
                colorCode: "#10b981",
                image: "/product/PLACA PRINCIPAL CUBIERTOS 2.webp",
            },
            {
                colorName: "Demostración de Uso",
                colorCode: "#f59e0b",
                image: "/product/PLACA PRINCIPAL CUBIERTOS.webp",
            }
        ]
    },
    {
        id: 22,
        title: "Cuchara de Polímero Personalizable",
        location: "Polímero - Utensilios (Libre de BPA)",
        description: "Cuchara de polímero libre de BPA con acabado brillo espejo. Ideal para personalizar con diseños florales, infantiles o nombres.",
        image: "/product/cuchara.webp",
        category: "Polímero",
        stock: null,
        website: "/contact",
        price: 400,
        variants: [
            {
                colorName: "Diseño Impreso",
                colorCode: "#d97706",
                image: "/product/cuchara.webp",
            },
            {
                colorName: "Especificaciones BPA Free",
                colorCode: "#f472b6",
                image: "/product/especificacion cuchara.webp",
            },
            {
                colorName: "Set de Cubiertos",
                colorCode: "#10b981",
                image: "/product/PLACA PRINCIPAL CUBIERTOS 2.webp",
            },
            {
                colorName: "Demostración de Uso",
                colorCode: "#f59e0b",
                image: "/product/PLACA PRINCIPAL CUBIERTOS.webp",
            }
        ]
    },
    {
        id: 23,
        title: "Papel Holofan Inkjet Estrellita",
        location: "Insumos - Holográficos",
        description: "Papel autoadhesivo holográfico premium con efecto estrellita transparente. Apto para impresiones familiares de inyección de tinta.",
        image: "/product/PapelHolofan.webp",
        category: "Insumos",
        stock: 20,
        website: "/contact",
        price: 2200,
        guideSlug: "efectos-brillantes-papel-holofan",
    },
    {
        id: 24,
        title: "Winky Paper Termocontraíble",
        location: "Insumos - Manualidades",
        description: "Hojas plásticas A4 termocontraíbles. Imprimí tu diseño o ilustración, cortá, aplicá calor y en minutos tenés pines y llaveros rígidos, duros y brillantes (se reduce un 60%). Ideal para personalizaciones artesanales.",
        image: "/product/WinkiPaper.webp",
        category: "Insumos",
        stock: 25,
        website: "/contact",
        price: "Consultar",
        guideSlug: "manual-uso-winky-paper",
        variants: [
            {
                colorName: "Hojas A4 Termocontraíble",
                colorCode: "#a855f7",
                image: "/product/WinkiPaper.webp",
            },
            {
                colorName: "Ejemplo Llavero Terminado",
                colorCode: "#22c55e",
                image: "/product/Llavero.webp",
            }
        ]
    },
    {
        id: 26,
        title: "Vaso Argentina Tapa Pelota",
        location: "Bazar - Souvenirs",
        description: "Vaso de 400cc celeste y blanco con tapa en forma de pelota de fútbol y sorbete rígido. Ideal para eventos deportivos.",
        image: "/product/VasoArgentina.webp",
        category: "Plástico",
        stock: 30,
        website: "/contact",
        price: 1090,
    },
    {
        id: 27,
        title: "Vaso Milkshake 380cc",
        location: "Bazar - Souvenirs",
        description: "Vaso Milk Shake plástico de 380cc con tapa tipo domo y sorbete. Disponible en colores pasteles.",
        image: "/product/VasoMilk380.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 890,
    },
    {
        id: 28,
        title: "Vaso Milkshake 330cc",
        location: "Bazar - Souvenirs",
        description: "Vaso Milk Shake plástico rígido de 330cc con tapa a rosca y sorbete. Ideal para sorpresas y cumples infantiles.",
        image: "/product/VasoMilk330.webp",
        category: "Plástico",
        stock: 60,
        website: "/contact",
        price: 990,
    },
    {
        id: 29,
        title: "Valijita Plástica Mediana Souvenir",
        location: "Bazar - Souvenirs",
        description: "Valijita plástica de 14x10x4.5 cm en colores surtidos. Ideal para souvenir o sorpresitas de cumpleaños infantiles.",
        image: "/product/ValijaMediana.webp",
        category: "Plástico",
        stock: 80,
        website: "/contact",
        price: 1490,
        variants: [
            {
                colorName: "Vista General",
                colorCode: "#e879f9",
                image: "/product/ValijaMediana.webp",
            },
            {
                colorName: "Colores Disponibles",
                colorCode: "#f59e0b",
                image: "/product/valijita(VaComoSegundaPlacaDeValijitas).webp",
            },
        ],
    },
    {
        id: 30,
        title: "Taza de Cerámica Glitter",
        location: "Cerámica - Tazas Especiales",
        description: "Taza de cerámica importada con un deslumbrante acabado de brillo glitter premium. Apta para microondas, ideal para diseños llamativos.",
        image: "/product/TazaGlitter.webp",
        category: "Cerámica",
        stock: 15,
        website: "/contact",
        price: 5100,
    },
    {
        id: 31,
        title: "Taza de Cerámica Perlada",
        location: "Cerámica - Tazas Especiales",
        description: "Taza de cerámica con acabado perlado nacarado de alta calidad. Brillo satinado único y elegante. Disponible en colores pasteles metalizados.",
        image: "/product/TazaPerlada.webp",
        category: "Cerámica",
        stock: 20,
        website: "/contact",
        price: 5100,
        variants: [
            {
                colorName: "Perla Rosa",
                colorCode: "#fbcfe8",
                image: "/product/TazaPerlada.webp",
            },
            {
                colorName: "Ver Colores",
                colorCode: "linear-gradient(135deg, #a5b4fc 50%, #fbcfe8 50%)",
                image: "/product/TazaPerladaColoresDisponibles.webp",
            }
        ]
    },
    {
        id: 48,
        title: "Taza Mágica de Cerámica",
        location: "Cerámica - Tazas Especiales",
        description: "Taza mágica de cerámica que revela tu diseño al agregar una bebida caliente. Ideal para regalos personalizados y sorpresas únicas. Apta para sublimación de alta calidad.",
        image: "/product/TazaMagicaCeramica.webp",
        category: "Cerámica",
        stock: 20,
        website: "/contact",
        price: 5400,
    },
    {
        id: 50,
        title: "Taza de Cerámica Interior Color Importada",
        location: "Cerámica - Tazas Importadas",
        description: "Taza de cerámica importada con interior y asa de color de alta intensidad. Acabado brillante de superficie lisa extra blanca, apta para sublimación en alta definición y microondas.",
        image: "/product/TazaInterirorColorImportada.webp",
        category: "Cerámica",
        stock: 30,
        website: "/contact",
        price: 4500,
    },
    {
        id: 32,
        title: "Botellita Souvenir con Sorbete",
        location: "Bazar - Infantil",
        description: "Botellita de vidrio tipo souvenir con tapa rosca de colores y sorbete incluido. Personalizable con etiqueta o sticker. Ideal para souvenirs de cumpleaños infantiles y primer año.",
        image: "/product/BotellitaConBombilla.webp",
        category: "Plástico",
        stock: 45,
        website: "/contact",
        price: 1950,
    },
    {
        id: 33,
        title: "Vaso de Café Térmico",
        location: "Polímero - Vasos Térmicos",
        description: "Vaso térmico estilo café en plástico personalizable para sublimar o estampar. Mantiene la temperatura con tapa segura.",
        image: "/product/VASO CAFE.webp",
        category: "Polímero",
        stock: 30,
        website: "/contact",
        price: 4100,
    },
    {
        id: 34,
        title: "Jarro Térmico de Polímero",
        location: "Sustratos - Polímero",
        description: "Jarro térmico plástico de polímero importado para sublimar. Tapa hermética anti-derrames y excelente acabado brillante.",
        image: "/product/JARRO TERMICO.webp",
        category: "Polímero",
        stock: 25,
        website: "/contact",
        price: 5300,
    },
    {
        id: 35,
        title: "Jarro Térmico con Pico",
        location: "Sustratos - Polímero",
        description: "Jarro térmico de polímero con tapa pico para mayor practicidad al beber. Superficie lista para sublimación de alta definición.",
        image: "/product/JARRO CON PICO.webp",
        category: "Polímero",
        stock: 25,
        website: "/contact",
        price: 4900,
        variants: [
            {
                colorName: "Vista Principal",
                colorCode: "#71007A",
                image: "/product/JARRO CON PICO.webp",
            },
            {
                colorName: "Tapa con Pico",
                colorCode: "#a855f7",
                image: "/product/jarro con pico 2.webp",
            },
            {
                colorName: "Detalle de Pico",
                colorCode: "#ec4899",
                image: "/product/jarro con pico 3.webp",
            }
        ]
    },
    {
        id: 36,
        title: "Jarro Osito con Asa",
        location: "Sustratos - Polímero Infantil",
        description: "Jarro infantil de polímero con tapa decorada con relieve de osito y asa ergonómica. Ideal para regalo escolar y souvenir.",
        image: "/product/jarro osito.webp",
        category: "Polímero",
        stock: 20,
        website: "/contact",
        price: 5200,
        variants: [
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/jarro osito.webp",
            },
            {
                colorName: "Celeste",
                colorCode: "#38bdf8",
                image: "/product/jarro osito color celeste.webp",
            },
            {
                colorName: "Rosa",
                colorCode: "#f472b6",
                image: "/product/jarro osito color rosa.webp",
            }
        ]
    },
    {
        id: 37,
        title: "Rompecabezas de Polímero 24 Piezas",
        location: "Polímero - Juegos y Regalos",
        description: "Rompecabezas de polímero blanco brillante de 24 piezas. Material rígido, irrompible y duradero, ideal para fotos familiares y regalos personalizados.",
        image: "/product/rompecabezas 24 piezas.webp",
        category: "Polímero",
        stock: 30,
        website: "/contact",
        price: 5550,
    },
    {
        id: 40,
        title: "Rompecabezas de Polímero 16 Piezas",
        location: "Polímero - Juegos y Regalos",
        description: "Rompecabezas de polímero blanco brillante de 16 piezas. Excelente definición de estampado, ideal para niños, souvenirs y recuerdos.",
        image: "/product/rompecabezas 16 piezas.webp",
        category: "Polímero",
        stock: 30,
        website: "/contact",
        price: 3900,
    },
    {
        id: 38,
        title: "Llavero de Polímero Rectangular",
        location: "Polímero - Souvenirs",
        description: "Llavero rectangular de polímero blanco rígido. Sublimable de ambos lados. Excelente acabado para recuerdos y promociones.",
        image: "/product/llavero rectangular.webp",
        category: "Polímero",
        stock: 50,
        website: "/contact",
        price: 390,
    },
    {
        id: 39,
        title: "Buzo Cuello Redondo Frisado Peinado Calidad Premium",
        location: "Textiles - Algodón Peinado Premium",
        description: "Buzo cuello redondo de algodón peinado calidad premium con frisa invisible. Puños y cintura elastizados, confección superior ideal para estampado o vinilo textil.",
        image: "/product/BuzoCuelloRedondoFrisadoPeinadoDeAlgodonCalidadPremium.webp",
        category: "Textiles",
        stock: null,
        website: "/contact",
        price: 21000,
        badge: "Liquidación Invierno -20%",
    },
    {
        id: 41,
        title: "Llavero Hueso de Polímero",
        location: "Polímero - Souvenirs",
        description: "Llavero de polímero rígido con forma de hueso. Sublimable en ambas caras, ideal para identificación de mascotas o recuerdos personalizados.",
        image: "/product/hueso.webp",
        category: "Polímero",
        stock: 50,
        website: "/contact",
        price: 390,
    },
    {
        id: 42,
        title: "Taza de Polímero Colección Pasteles",
        location: "Polímero - Tazas Especiales",
        description: "Taza plástica de polímero con acabado brillante en colores pasteles premium. Irrompible y muy resistente, ideal para uso infantil o diario.",
        image: "/product/coleccion pasteles.webp",
        category: "Polímero",
        stock: 30,
        website: "/contact",
        price: 1650,
    },
    {
        id: 43,
        title: "Termo Sublimable",
        location: "Plástico - Termos",
        description: "Termo de acero inoxidable con recubrimiento sublimable de alta resistencia. Conserva la temperatura de tus bebidas por horas y es resistente a golpes. Ideal para regalos personalizados.",
        image: "/product/termo sublimable.webp",
        category: "Plástico",
        stock: 15,
        website: "/contact",
        price: 12100,
    },
    {
        id: 44,
        title: "Burbujero",
        location: "Bazar - Souvenirs",
        description: "Burbujero personalizable ideal para souvenirs de cumpleaños y eventos infantiles. Liviano, colorido y muy popular entre los más chicos.",
        image: "/product/burbujeros.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1490,
    },
    {
        id: 45,
        title: "Vaso Acrílico Glitter 350cc",
        location: "Bazar - Souvenirs",
        description: "Vaso CRISTAL 350cc con tapa y sorbete de color. Medida: 7,5x10,5 cm (diam x alto). Disponible en colores: rojo, verde, amarillo, celeste, azul, rosa, violeta, blanco, negro, naranja, rosa pastel, celeste pastel, verde pastel, lila, amarillo pastel, salmón. Transparente y Glitter (color de sorbete a elección, NO TRANSPARENTE). Ideal para fiestas, eventos, cumpleaños, souvenirs y bebidas frías.",
        image: "/product/vaso acrilico glitter 350 cc.webp",
        category: "Plástico",
        stock: 40,
        website: "/contact",
        price: 1490,
        variants: [
            {
                colorName: "Tonos Pasteles y Transparente",
                colorCode: "#a5f3fc",
                image: "/product/vaso acrilico glitter 350 cc.webp",
            },
            {
                colorName: "Tonos Intensos",
                colorCode: "#7c3aed",
                image: "/product/vaso acrilico glitter 350 cc colores intensos(SegundaPlaca).webp",
            },
            {
                colorName: "Colores de Tapa Disponibles",
                colorCode: "linear-gradient(135deg, #ef4444 20%, #3b82f6 40%, #eab308 60%, #a855f7 80%)",
                image: "/product/COLORES DE TAPA DISPONIBLES VASOS GLITTER.webp",
            },
        ],
    },
    {
        id: 46,
        title: "Vaso de Fiesta",
        location: "Plástico - Eventos",
        description: "Vaso de fiesta ideal para eventos, cumpleaños y souvenirs. Disponible en dos medidas: 750 ml a $1.800 y 500 ml a $1.400.",
        image: "/product/VasoFiesta1.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: "$1.400 / $1.800",
        variants: [
            {
                colorName: "Vista 1",
                colorCode: "transparent",
                image: "/product/VasoFiesta1.webp",
            },
            {
                colorName: "Vista 2",
                colorCode: "transparent",
                image: "/product/VasoFiesta2.webp",
            },
        ],
    },
    {
        id: 47,
        title: "Lunchera Organizador Transparente",
        location: "Plástico - Organizadores",
        description: "Lunchera organizador transparente y más colores. Ideal para viandas, organización personal y souvenirs.",
        image: "/product/LUNCHERA1.webp",
        category: "Plástico",
        stock: 40,
        website: "/contact",
        price: 2490,
        variants: [
            {
                colorName: "Vista 1",
                colorCode: "transparent",
                image: "/product/LUNCHERA1.webp",
            },
            {
                colorName: "Vista 2",
                colorCode: "transparent",
                image: "/product/LUNCHERA2.webp",
            },
        ],
    },
    {
        id: 49,
        title: "Medias Sublimables",
        location: "Textiles - Medias",
        description: "Medias sublimables para niños y adultos. Aptas para sublimación de alta definición, suaves y de gran durabilidad.",
        image: "/product/MediasArgMessi.webp",
        category: "Textiles",
        stock: 30,
        website: "/contact",
        price: 3500,
        variants: [
            {
                colorName: "Diseño Selección / Messi",
                colorCode: "#38bdf8",
                image: "/product/MediasArgMessi.webp",
            },
            {
                colorName: "Diseño Blanco y Negro",
                colorCode: "#000000",
                image: "/product/MediasBlancoNegro.webp",
            },
            {
                colorName: "Diseño Homero Simpson",
                colorCode: "#facc15",
                image: "/product/MediasHomero.webp",
            },
        ],
    },
    {
        id: 51,
        title: "Botella Térmica Lechera",
        location: "Acero / Aluminio - Botellas",
        description: "Botella térmica en forma de botella de leche con recubrimiento sublimable. Mantiene temperatura por horas, acabado metálico premium. Ideal para regalos personalizados únicos.",
        image: "/product/BotellaTermicaLechera.webp",
        category: "Acero",
        stock: null,
        website: "/contact",
        price: 13500,
    },
    {
        id: 52,
        title: "Vaso Térmico de Silicona",
        location: "Polímero - Vasos Térmicos",
        description: "Vaso térmico de polímero con tapa de silicona personalizable. Ideal para mantener tus bebidas frías o calientes.",
        image: "/product/VasoTernicoSilicona.webp",
        category: "Polímero",
        stock: null,
        website: "/contact",
        price: 5090,
    },
    {
        id: 53,
        title: "Kit de Juego para Masas",
        location: "Plástico - Infantil / Souvenirs",
        description: "Kit de juego para masas. Incluye 3 accesorios surtidos en forma y color, 6 cortantes de 4.5 cm y 1 palo de amasar de 11 cm. Ideal para souvenirs infantiles y actividades creativas.",
        image: "/product/Kit de juego para Masas.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1590,
    },
    {
        id: 54,
        title: "Botella Plástica Caramañola 750cc",
        location: "Plástico - Deportivo",
        description: "Botella plástica caramañola estilo deportiva de 750cc. Disponible en llamativos colores fuertes y delicados tonos pasteles. Ideal para deportes, uso diario y personalización.",
        image: "/product/Botella plástica caramañola.webp",
        category: "Plástico",
        stock: 40,
        website: "/contact",
        price: 1549,
    },
    {
        id: 55,
        title: "Vaso con Tapa Rígida y Sorbete Color 473ml",
        location: "Plástico - Vasos & Souvenirs",
        description: "Vaso con tapa rígida y sorbete color, ideal para bebidas frías, jugos, licuados, smoothies, cafés fríos, frappés, eventos, souvenirs, combos personalizados y uso diario. Su diseño moderno y práctico lo convierte en una excelente opción para emprendimientos de personalización, regalería, cotillón, cafeterías y fiestas. Disponible en colores: Negro, Blanco y Natural traslúcido. Capacidad: 473ml.",
        image: "/product/VasoTapaRigida.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1400,
        variants: [
            {
                colorName: "Negro",
                colorCode: "#171717",
                image: "/product/VasoTapaRigida.webp",
            },
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/VasoTapaRigida.webp",
            },
            {
                colorName: "Natural Traslúcido",
                colorCode: "#e5e7eb",
                image: "/product/VasoTapaRigida.webp",
            },
        ],
    },
    {
        id: 56,
        title: "Vaso Glitter con Tapa Plana y Sorbete 330cc",
        location: "Plástico - Souvenirs & Eventos",
        description: "Vaso GLITTER con tapa plana y sorbete descartable transparente incluido. Capacidad 330cc (Medida: 8x13cm). Ideal para fiestas, eventos y souvenirs personalizados.",
        image: "/product/VasoGliter.webp",
        category: "Plástico",
        stock: 40,
        website: "/contact",
        price: 1290,
    },
    {
        id: 57,
        title: "Vaso de Plástico 300cc con Tapa Plana y Sorbete",
        location: "Plástico - Souvenirs & Eventos",
        description: "Vaso de plástico de 300cc con tapa plana y sorbete transparente incluido. Disponible en hermosa gama de colores pasteles. Ideal para souvenirs, candy bar y cumpleaños infantiles.",
        image: "/product/VasoPlasticoTapaPlanaSorbete.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1100,
    },
    {
        id: 58,
        title: "Vaso de Plástico con Pico Antiderrame 300cc",
        location: "Plástico - Infantil",
        description: "Vaso de plástico con pico antiderrames. Capacidad 300cc (Medida: 8x13cm). Disponible en variedad de colores pasteles y colores fuertes. Práctico y seguro para los más chicos.",
        image: "/product/VasoPlasticoPicoAntiaderente.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1100,
    },
    {
        id: 59,
        title: "Termo Botella Cordón 500ml",
        location: "Acero Inoxidable - Termos",
        description: "Termo botella de acero inoxidable con tapa a rosca y cordón de agarre. Capacidad 500 ml. Dimensiones: 25 cm de alto, 6 cm de base y 4,3 cm de diámetro de boca. Mantiene frío/calor por horas.",
        image: "/product/Termo Botella Cordon 500ml-1.webp",
        category: "Acero",
        stock: 25,
        website: "/contact",
        price: 13900,
        badge: "Sin Stock",
        variants: [
            {
                colorName: "Vista General",
                colorCode: "#ffffff",
                image: "/product/Termo Botella Cordon 500ml-1.webp",
            },
            {
                colorName: "Medidas y Capacidad",
                colorCode: "#71007A",
                image: "/product/Termo Botella Cordon 500ml-2.webp",
            },
        ],
    },
    {
        id: 60,
        title: "Vaso Térmico con Tapa de Acrílico 500ml",
        location: "Acero Inoxidable - Vasos Térmicos",
        description: "Vaso térmico de acero inoxidable sublimable con capacidad de 500ml. Incluye tapa de acrílico transparente hermética, sorbete de acero inoxidable y cepillo limpiador.",
        image: "/product/VASO TERMICO TAPA ACRILICO 500ML.webp",
        category: "Acero",
        stock: 30,
        website: "/contact",
        price: 13100,
        badge: "Sin Stock",
    },
    {
        id: 61,
        title: "Termo Botella con Tapa de Bambú 500ml",
        location: "Acero Inoxidable - Botellas Térmicas",
        description: "Botella térmica de acero inoxidable sublimable de 500ml. Tapa con detalle de madera/bambú y manija metálica abatible de transporte. Excelente retención térmica.",
        image: "/product/Termo Botella 500ml.webp",
        category: "Acero",
        stock: 25,
        website: "/contact",
        price: 16900,
    },
    {
        id: 62,
        title: "Termo Taza Térmico",
        location: "Acero Inoxidable - Termos",
        description: "Termo de acero inoxidable con tapa multifunción tipo taza con manija. Ideal para llevar café o infusiones calientes con máxima comodidad y aislamiento térmico.",
        image: "/product/Termo Taza Termico.webp",
        category: "Acero",
        stock: 20,
        website: "/contact",
        price: 12900,
        badge: "Disponible en color blanco",
    },
    {
        id: 63,
        title: "Termo Botella Digital Inteligente",
        location: "Acero Inoxidable - Termos Inteligentes",
        description: "Termo botella inteligente de acero inoxidable con sensor táctil y pantalla LED en la tapa que muestra la temperatura en tiempo real. Incluye filtro infusor de acero. Capacidad 500ml.",
        image: "/product/Termo Botella Digital Inteligente.webp",
        category: "Acero",
        stock: 30,
        website: "/contact",
        price: 11900,
        badge: "Sin Stock",
    },
    {
        id: 64,
        title: "Botella Térmica Sublimable 500ml",
        location: "Acero Inoxidable - Botellas Térmicas",
        description: "Botella térmica sublimable de 500ml fabricada en acero inoxidable de doble pared. Mantiene bebidas frías o calientes durante todo el día. Acabado blanco brillante listo para estampar.",
        image: "/product/Botella Termica Sublimable 500ml.webp",
        category: "Acero",
        stock: null,
        website: "/contact",
        price: 13500,
        badge: "Sin Stock",
    },
    {
        id: 65,
        title: "Gorra de Gabardina",
        location: "Gorras - Gabardina",
        description: "Gorra de gabardina lisa 100% algodón de excelente calidad con visera curva y cierre metálico regulable. Ideal para bordado, transfer o estampados personalizados.",
        image: "/product/GORRA GABARDINA.webp",
        category: "Textiles",
        stock: 30,
        website: "/contact",
        price: 4800,
    },
    {
        id: 72,
        title: "Taza Muchi",
        location: "Polímero - Tazas & Mugs",
        description: "Taza de polímero ergonómica de 440 ml con mayor capacidad, asa sublimable y base sublimable. Apta para microondas y lavavajillas. Ideal para personalización integral con diseños envolventes.",
        image: "/product/TazaMuchi.webp",
        category: "Polímero",
        stock: 50,
        website: "/contact",
        price: 2700,
        details: `Especificaciones Técnicas Taza Muchi:
• Capacidad: 440 ml (mayor capacidad que una taza convencional).
• Asa ergonómica y sublimable para diseños integrales.
• Base sublimable: podés estampar la superficie completa de la base.
• Material: Polímero virgen ultra resistente a golpes y caídas.
• Apta para microondas y lavavajillas.
• Diseños listos para usar: descargá abajo las plantillas en formato PDF a medida.`,
        variants: [
            {
                colorName: "Diseño Flores",
                colorCode: "#71007A",
                image: "/product/TazaMuchi.webp",
            },
            {
                colorName: "Vista Lateral Asa",
                colorCode: "#ec4899",
                image: "/product/TazaMuchi_2.webp",
            },
            {
                colorName: "Especificación Técnica (440ml)",
                colorCode: "#f43f5e",
                image: "/product/TazaMuchi_3.webp",
            },
            {
                colorName: "Muestra en Conjunto",
                colorCode: "#a855f7",
                image: "/product/TazaMuchi_4.webp",
            },
        ],
        downloadableTemplates: [
            {
                title: "Diseño 1 - Flores (PDF)",
                fileUrl: "/product/DiseñoFloresMuchi.pdf",
            },
            {
                title: "Diseño 2 - Corazones (PDF)",
                fileUrl: "/product/DiseñoCorazonesMuchi.pdf",
            },
            {
                title: "Diseño 3 - Conejo (PDF)",
                fileUrl: "/product/DiseñoConejoMuchi.pdf",
            },
            {
                title: "Diseño 4 - Corazones Líneas (PDF)",
                fileUrl: "/product/DiseñoCorazonesMuchi_2.pdf",
            },
        ],
    },
    {
        id: 70,
        title: "Papel Sublistick",
        location: "Insumos - Stickers Sublimables",
        description: "Sublistick es un papel plástico sublimable que te permite crear stickers personalizados de alta calidad. No se imprime directamente, sino que se personaliza mediante el proceso de sublimación, logrando colores vibrantes, detalles nítidos y una excelente resistencia al desgaste y la decoloración, para que tus diseños se mantengan como el primer día.",
        image: "/product/PapelSublistick_2.webp",
        category: "Insumos",
        stock: 100,
        website: "/contact",
        price: 1650,
        details: `Instrucciones de Uso y Aplicación:
• Precio por hoja individual: $1.650.
• Método de estampado: no se imprime directamente. Se imprime el diseño en modo espejo sobre papel de sublimación tradicional con tintas de sublimación y luego se transfiere al Sublistick con prensa térmica o calor parejo.
• Terminaciones disponibles:
  - Base Transparente: ideal para vasos, botellas plásticas, frascos de vidrio y superficies traslúcidas.
  - Base Blanco: ideal para tuppers, loncheras, cajas, plásticos oscuros o con fondo de color para resaltar la máxima viveza cromática.
• Alta durabilidad: impermeable, súper resistente al lavado y a la fricción diaria.`,
        variants: [
            {
                colorName: "Base Transparente",
                colorCode: "#cbd5e1",
                image: "/product/PapelSublistickBaseTransparente.webp",
                price: 1650,
            },
            {
                colorName: "Base Blanca",
                colorCode: "#ffffff",
                image: "/product/PapelSublistickBaseBlanco.webp",
                price: 1650,
            },
            {
                colorName: "Aplicado en Vaso",
                colorCode: "#f472b6",
                image: "/product/PapelSublistick_2.webp",
                price: 1650,
            },
            {
                colorName: "Aplicado en Tupper",
                colorCode: "#f59e0b",
                image: "/product/PapelSublistickBaseBlanco_2.webp",
                price: 1650,
            },
        ],
    },
    {
        id: 71,
        title: "Vaso Fiesta con Glitter",
        location: "Plástico - Vasos & Souvenirs",
        description: "Vaso fiesta con efecto glitter brillante, tapa de color y sorbete. Su llamativo acabado tornasolado y variedad de colores de tapas lo convierten en la opción perfecta para cumpleaños, eventos y souvenirs.",
        image: "/product/VasoFiestaConGlitter.webp",
        category: "Plástico",
        stock: 60,
        website: "/contact",
        price: 1400,
        variants: [
            {
                colorName: "Vasos Glitter",
                colorCode: "#f3e8ff",
                image: "/product/VasoFiestaConGlitter.webp",
            },
            {
                colorName: "Tapas de Colores",
                colorCode: "linear-gradient(135deg, #06b6d4, #eab308, #ef4444, #3b82f6)",
                image: "/product/vasoFiestaConGlitterTapaColores.webp",
            },
        ],
    },
    {
        id: 73,
        title: "Yerbera y Azucarera Workat",
        location: "Polímero - Set Matero",
        description: "Set de yerbera y azucarera de polímero marca Workat, ideales para sublimar. Cuenta con un diseño práctico, tapa a presión con cierre seguro y pico vertedor giratorio. Excelente calidad, resistencia y listas para personalizar.",
        image: "/product/Yerbera y azucarera workat_1.webp",
        category: "Polímero",
        stock: 20,
        website: "/contact",
        price: 9750,
        details: `Características principales del set:
• Yerbera con amplia capacidad (hasta 400g de yerba aprox.).
• Azucarera con capacidad hasta 200g de azúcar.
• Material: Polímero virgen de alto impacto, acabado brillo espejo.
• Tapa con cierre seguro: sistema giratorio con trabas que evita aperturas accidentales.
• Pico vertedor de fácil uso.
• 100% sublimables en toda su circunferencia.`,
        variants: [
            {
                colorName: "Cierre Seguro",
                colorCode: "#bae6fd",
                image: "/product/Yerbera y azucarera workat_1.webp",
            },
            {
                colorName: "Yerbera",
                colorCode: "#fef08a",
                image: "/product/Yerbera y azucarera workat_2.webp",
            },
            {
                colorName: "Azucarera",
                colorCode: "#f472b6",
                image: "/product/Yerbera y azucarera workat_3.webp",
            },
            {
                colorName: "Set Completo",
                colorCode: "#c084fc",
                image: "/product/Yerbera y azucarera workat_4.webp",
            },
            {
                colorName: "Set Rosa",
                colorCode: "#fbcfe8",
                image: "/product/Yerbera y azucarera workat_5.webp",
            },
            {
                colorName: "Set Celeste",
                colorCode: "#bfdbfe",
                image: "/product/Yerbera y azucarera workat_6.webp",
            },
        ],
    },
    {
        id: 74,
        title: "Copa de Polímero",
        location: "Polímero - Copas & Bazar",
        description: "Copa plástica de polímero apilable con acabado brillo espejo. 100% sublimable de borde a borde (full print). Diseño exclusivo en el mercado, ideal para eventos, fiestas y regalos personalizados.",
        image: "/product/CopaPolimero_1.webp",
        category: "Polímero",
        stock: 30,
        website: "/contact",
        price: 3500,
        details: `Especificaciones Técnicas Copa de Polímero:
• 100% Sublimable de borde a borde (Full Print).
• Acabado Brillo Espejo deslumbrante.
• Diseñadas especialmente, únicas en el mercado.
• Apilables: podés apilarlas entre ellas o con tazas.
• Material: Polímero virgen de alta resistencia.`,
        variants: [
            {
                colorName: "Especificaciones Técnicas",
                colorCode: "#71007A",
                image: "/product/CopaPolimero_1.webp",
            },
            {
                colorName: "Muestra y Apilado",
                colorCode: "#06b6d4",
                image: "/product/CopaPolimero_2.webp",
            },
        ],
    },
    {
        id: 75,
        title: "Vaso Halloween",
        location: "Plástico - Vasos & Souvenirs",
        description: "Vaso temático de Halloween con capacidad de 400ml, disponible en varios modelos. Ideal para fiestas, eventos y souvenirs.",
        image: "/product/VasoHalloween.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1290,
        details: `Especificaciones Técnicas Vaso Halloween:
• Capacidad: 400ml.
• Varios modelos y diseños temáticos disponibles.
• Material: Plástico resistente libre de BPA.
• Excelente calidad para fiestas, eventos y souvenirs.`,
    },
    {
        id: 77,
        title: "Bombilla para Mate",
        location: "Acero / Aluminio - Accesorios Materos",
        description: "Bombilla metálica para mate con resorte desmontable de fácil limpieza. Gran surtido de colores vibrantes y terminaciones para acompañar tu mate personalizado.",
        image: "/product/BombillaMate.webp",
        category: "Acero / Aluminio",
        stock: 50,
        website: "/contact",
        price: 1500,
        details: `Especificaciones Técnicas Bombilla para Mate:
• Material: Metálica esmaltada / anodizada de alta calidad
• Filtro con resorte desmontable para una limpieza rápida y eficaz
• Amplia variedad de colores disponibles
• El complemento ideal para tus mates`,
    },
    {
        id: 78,
        title: "Vaso Quencher Sublimable 1,2L",
        location: "Acero Inoxidable - Vasos Térmicos",
        description: "Vaso Quencher de acero inoxidable con capacidad de 1,2 litros. Cuenta con manija ergonómica, tapa a rosca con pico intercambiable y sorbete. 100% sublimable, ideal para conservar bebidas frías o calientes.",
        image: "/product/Vaso Quencher  Sublimable 1,2L-3.webp",
        category: "Acero / Aluminio",
        stock: 25,
        website: "/contact",
        price: 19000,
        details: `Especificaciones Técnicas Vaso Quencher:
• Capacidad: 1,2 Litros (1200 ml).
• Material: Acero inoxidable de alta resistencia térmica (doble pared).
• 100% Sublimable: superficie tratada para estampado de máxima definición.
• Tapa a rosca hermética con pico intercambiable.
• Manija ergonómica de agarre seguro.
• Incluye sorbete.`,
        variants: [
            {
                colorName: "100% Sublimable",
                colorCode: "#71007A",
                image: "/product/Vaso Quencher  Sublimable 1,2L-3.webp",
            },
            {
                colorName: "Pico Intercambiable",
                colorCode: "#f59e0b",
                image: "/product/Vaso Quencher  Sublimable 1,2L-1.webp",
            },
            {
                colorName: "Tapa a Rosca",
                colorCode: "#cbd5e1",
                image: "/product/Vaso Quencher  Sublimable 1,2L-2.webp",
            },
        ],
    },
    {
        id: 79,
        title: "Papel Especial Tatufan",
        location: "Papeles Especiales - Tatuajes Temporales",
        description: "Papel especial Tatufan by Art-Jet en formato A4 para crear tatuajes temporales mágicos y divertidos. Diseñado para imprimir con impresoras inkjet y tintas al agua. Incluye hoja imprimible y film de transferencia para aplicar fácilmente con agua sobre la piel.",
        image: "/product/PapelEspecialTatufan.webp",
        category: "Papeles especiales",
        stock: 50,
        website: "/contact",
        price: 3400,
        details: `Especificaciones Técnicas Papel Especial Tatufan:
• Precio por hoja individual / juego: $3.400.
• Marca: Tatufan by Art-Jet.
• Formato: A4.
• Contenido del juego: (1) hoja imprimible con tinta al agua / inkjet + (1) hoja de transferencia para tatuajes temporales.
• Compatibilidad: Apto para impresoras de inyección de tinta (inkjet) con tintas estándar o fotográficas al agua.
• Modo de uso: Imprimí tu diseño en la hoja base, colocá la lámina adhesiva transparente, recortá la figura y aplicala sobre la piel limpia humedeciendo con un paño.
• Ideal para: Fiestas infantiles, cumpleaños, eventos temáticos, souvenirs y proyectos creativos.`,
        variants: [
            {
                colorName: "Hoja A4",
                colorCode: "#f59e0b",
                image: "/product/PapelEspecialTatufan.webp",
                price: 3400,
            },
        ],
    },
    {
        id: 80,
        title: "Botella Deportiva Hoppy 750ml",
        location: "Plástico - Botella Deportiva",
        description: "Botella deportiva Hoppy de 750ml, ideal para personalizar con sublimación. Diseño ergonómico, resistente y libre de BPA. Perfecta para actividades físicas, viajes y uso diario.",
        image: "/product/Botella Deportiva Hoppy 750ml_1.webp",
        category: "Plástico",
        stock: 20,
        website: "/contact",
        price: 3600,
        details: `Especificaciones Técnicas Botella Deportiva Hoppy 750ml:
• Precio: $3.600.
• Capacidad: 750 ml.
• Material: Plástico resistente libre de BPA, 100% sublimable.
• Cierre: Tapa a rosca segura.
• Uso: Actividades deportivas, viajes, uso diario.
• Ideal para: Personalización con sublimación full print.`,
        variants: [
            {
                colorName: "Vista 1",
                colorCode: "#e2e8f0",
                image: "/product/Botella Deportiva Hoppy 750ml_1.webp",
                price: 3600,
            },
            {
                colorName: "Vista 2",
                colorCode: "#94a3b8",
                image: "/product/Botella Deportiva Hoppy 750ml_2.webp",
                price: 3600,
            },
        ],
    },
    {
        id: 81,
        title: "Botella Deportiva Hoppy 400ml",
        location: "Plástico - Botella Deportiva",
        description: "Botella deportiva Hoppy de 400ml, compacta y cómoda para llevar a todos lados. Personalizable con sublimación, libre de BPA. Ideal para niños y para quienes buscan un formato más pequeño.",
        image: "/product/Botella deportiva hoppy 400ml_1.webp",
        category: "Plástico",
        stock: 20,
        website: "/contact",
        price: 3000,
        details: `Especificaciones Técnicas Botella Deportiva Hoppy 400ml:
• Precio: $3.000.
• Capacidad: 400 ml.
• Material: Plástico resistente libre de BPA, 100% sublimable.
• Cierre: Tapa a rosca segura.
• Uso: Actividades deportivas, escuela, viajes, uso diario.
• Ideal para: Personalización con sublimación full print.`,
        variants: [
            {
                colorName: "Vista 1",
                colorCode: "#e2e8f0",
                image: "/product/Botella deportiva hoppy 400ml_1.webp",
                price: 3000,
            },
            {
                colorName: "Vista 2",
                colorCode: "#94a3b8",
                image: "/product/Botella deportiva hoppy 400ml_2.webp",
                price: 3000,
            },
        ],
    },
    {
        id: 82,
        title: "Contenedor cuadrado tipo taper Medida 10.5x10.5x7 cm",
        location: "Plástico - Organizadores & Souvenirs",
        description: "Contenedor cuadrado tipo taper (10.5 x 10.5 x 7 cm). Ideal para viandas, golosineros, souvenirs, combos personalizados y organización. Disponible en colores pasteles, colores fuertes y línea glitter.",
        image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1490,
        details: `Especificaciones Técnicas Contenedor Cuadrado Tipo Taper:
• Medidas: 10.5 x 10.5 x 7 cm.
• Formato: Cuadrado con tapa hermética a presión.
• Material: Plástico resistente libre de BPA.
• Colores Pasteles: Rosa, celeste, amarillo, salmón, lila.
• Colores Fuertes: Rojo, verde, azul.
• Acabados: Línea colores lisos y línea Glitter.
• Usos: Souvenirs, golosineros, viandas escolares, orden en el hogar y personalización.`,
        variants: [
            {
                colorName: "Rosa Pastel",
                colorCode: "#fbcfe8",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Celeste Pastel",
                colorCode: "#bae6fd",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Amarillo Pastel",
                colorCode: "#fef08a",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Salmón Pastel",
                colorCode: "#fca5a5",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Lila Pastel",
                colorCode: "#e9d5ff",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Rojo Fuerte",
                colorCode: "#dc2626",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Verde Fuerte",
                colorCode: "#16a34a",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Azul Fuerte",
                colorCode: "#2563eb",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
            {
                colorName: "Glitter",
                colorCode: "linear-gradient(135deg, #fbcfe8 0%, #c084fc 50%, #67e8f9 100%)",
                image: "/product/ContenedorCuadradoTipoTaperMedida10.5x10.5x7Cm.webp",
            },
        ],
    },
    {
        id: 83,
        title: "Cepillo de dientes GLITTER con envoltorio individual",
        location: "Plástico - Higiene & Souvenirs",
        description: "Cepillo de dientes infantil línea Glitter con cerdas suaves y diseño atractivo con destellos de glitter. Viene con tubo individual higiénico transparente, tapa a rosca combinada y cerdas suaves para niños. Ideal para regalos, eventos, souvenirs y clínicas.",
        image: "/product/CepilloDeDientesEnvoltorioIndividualGLITTER.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1400,
        details: `Especificaciones Técnicas Cepillos de Dientes Infantiles - Línea GLITTER:
• Diseño atractivo combinado con glitter.
• Tubo individual higiénico transparente con tapa a rosca combinada.
• Cerdas suaves ideales para niños (Nylon suave).
• Material del tubo: Plástico de alta transparencia.
• Doble protección: Con envoltorio individual (cepillo) + tubo con tapa.
• Ideal para regalos, eventos, souvenirs y clínicas odontológicas.`,
    },
    {
        id: 84,
        title: "Cepillo de dientes luminoso con envoltorio individual + Vaso para cepillos de color",
        location: "Plástico - Higiene & Souvenirs",
        description: "Cepillo de dientes luminoso (Línea Glow) que brilla en la oscuridad con cerdas suaves para niños en un único tono blanco, con envoltorio individual + vaso plástico de color a juego de 9cm de alto. Ideal para crear hábitos divertidos, eventos y souvenirs.",
        image: "/product/CepilloDeDientesLuminoso.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1100,
        details: `Especificaciones Técnicas Cepillos de Dientes Infantiles - Línea GLOW:
• Diseño innovador que brilla en la oscuridad (Glow in the dark).
• Cepillo en un único tono con cerdas blancas suaves para niños.
• Incluye vaso plástico de color a juego (Medidas: 45mm x 90mm de alto).
• Empaque individual higiénico transparente.
• Variedad de colores de vasos: Rosa pastel, rojo, celeste pastel, amarillo pastel, verde, lila, transparente, turquesa, blanco, dorado, plateado, negro.
• Ideal para crear hábitos divertidos, souvenirs y regalos.`,
        variants: [
            {
                colorName: "Rosa Pastel",
                colorCode: "#fbcfe8",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Rojo",
                colorCode: "#ef4444",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Celeste Pastel",
                colorCode: "#bae6fd",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Amarillo Pastel",
                colorCode: "#fef08a",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Verde",
                colorCode: "#22c55e",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Lila",
                colorCode: "#d8b4fe",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Transparente",
                colorCode: "rgba(255,255,255,0.7)",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Turquesa",
                colorCode: "#06b6d4",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Blanco",
                colorCode: "#ffffff",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Dorado",
                colorCode: "#eab308",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Plateado",
                colorCode: "#cbd5e1",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
            {
                colorName: "Negro",
                colorCode: "#171717",
                image: "/product/CepilloDeDientesLuminoso.webp",
            },
        ],
    },
    {
        id: 85,
        title: "Cepillo de dientes con envoltorio individual + tubo con tapa",
        location: "Plástico - Higiene & Souvenirs",
        description: "Cepillo de dientes infantil línea estándar con diseño clásico y ergonómico. Cuenta con doble protección: envoltorio individual higiénico + tubo transparente con tapa de color. Cerdas suaves para niños, ideal para viajes, eventos y souvenirs.",
        image: "/product/CepilloDeDientesConEnvoltorioIndividual.webp",
        category: "Plástico",
        stock: 50,
        website: "/contact",
        price: 1500,
        details: `Especificaciones Técnicas Cepillos de Dientes Infantiles - Línea Estándar:
• Diseño clásico y ergonómico.
• Doble protección: Envoltorio individual + Tubo transparente con tapa.
• Tubo transparente higiénico de plástico de alta transparencia.
• Cerdas suaves para niños (Nylon suave).
• Ideal para viajes, eventos escolares, souvenirs y regalos.`,
    },
    {
        id: 86,
        title: "Medias de Fútbol",
        location: "Textiles - Medias",
        description: "Medias de fútbol deportivas de diseño anatómico y elástico. Brindan un ajuste cómodo y seguro para alto rendimiento en partidos y entrenamientos.",
        image: "/product/MediasFutbol.webp",
        category: "Textiles",
        stock: 30,
        website: "/contact",
        price: 5500,
        details: `Especificaciones Técnicas Medias de Fútbol:
• Medias deportivas largas de fútbol.
• Tejido elástico y anatómico con refuerzo y compresión en zonas clave.
• Excelente calce y comodidad durante la actividad física.
• Ideales para entrenamientos, partidos y personalización.`,
    },
];

export const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: "Gisela B.",
        role: "Diseñadora Gráfica & Emprendedora",
        initials: "GB",
        content: "El papel de secado rápido es una maravilla. Los colores se transfieren con una fidelidad del 100%. Además, la atención de Daiana es excelente.",
    },
    {
        id: 2,
        name: "Lucas R.",
        role: "Propietario de Estampados Mendoza",
        initials: "LR",
        content: "Excelente calidad de tazas y tintas. Compramos al por mayor para nuestro taller de sublimados y la consistencia en el color es impecable.",
    },
];

export const contactData: ContactItem[] = [
    {
        id: 1,
        icon: Mail,
        title: "Email",
        description: siteConfig.contact.email,
        href: `mailto:${siteConfig.contact.email}`,
    },
    {
        id: 2,
        icon: Phone,
        title: "Teléfono",
        description: siteConfig.contact.phone,
        href: `https://wa.me/${siteConfig.contact.phone.replace("+", "")}?text=${encodeURIComponent(siteConfig.contact.whatsappText)}`,
    },
    {
        id: 3,
        icon: MapPin,
        title: "Ubicación",
        description: siteConfig.contact.location,
        href: siteConfig.contact.mapsLink,
    },
    {
        id: 4,
        icon: Facebook,
        title: "Facebook",
        description: siteConfig.socials.facebookHandle,
        href: siteConfig.socials.facebook,
    },
    {
        id: 5,
        icon: Instagram,
        title: "Instagram",
        description: siteConfig.socials.instagramHandle,
        href: siteConfig.socials.instagram,
    },
];

export const businessHours: BusinessHour[] = siteConfig.businessHours;

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "Manual de Uso: Winky Paper Termocontraíble",
        excerpt: "Paso a paso para crear pines, llaveros y accesorios rígidos increíbles con papel Winky y calor.",
        image: "/product/WinkiPaper.webp",
        slug: "manual-uso-winky-paper",
        category: "Manualidades",
        readTime: "4 min",
        steps: [
            "Imprimí tu diseño favorito directamente sobre el papel Winky con tu impresora de inyección de tinta (inkjet).",
            "Una vez impreso el diseño, dejá secar unos minutos y procurá no tocar la cara impresa para evitar rayones.",
            "Cortá la figura con tijera siguiendo el contorno, recordando que el papel se encogerá cerca de un 60%.",
            "Si querés hacer un llavero o colgante, realizá la perforación para la argolla antes de aplicar calor.",
            "Colocá la pieza en un horno precalentado a 150-160°C. Verás que la pieza se arruga y dobla; es parte del proceso normal.",
            "Cuando la pieza vuelva a quedar completamente plana y de tamaño reducido, es momento de retirarla del horno.",
            "Al retirar del horno, aplicale presión inmediata con una superficie plana (como un rodillo o libro) para que quede liso."
        ],
        tips: [
            "El encogimiento del papel es disparejo; depende de la temperatura y el calor que reciba dentro del horno.",
            "Al contraerse, los colores se contraen con la imagen, quedando con mayor intensidad. Usá colores menos saturados.",
            "Agregá laca UV o barniz brillante sobre la cara impresa una vez fría para una mayor protección y brillo."
        ],
        infographicImage: "/product/ConsejosDeUsoParaReemplazarEnTutoriales.webp"
    },
    {
        id: 2,
        title: "Efecto Estrellita: Diseños con Papel Holofan",
        excerpt: "Cómo usar tramas autoadhesivas holográficas brillantes para crear stickers impermeables con efectos visuales deslumbrantes.",
        image: "/product/PapelHolofan.webp",
        slug: "efectos-brillantes-papel-holofan",
        category: "Insumos",
        readTime: "3 min",
        steps: [
            "Seleccioná la trama holográfica que prefieras. El efecto estrellita transparente es ideal para dar toques mágicos.",
            "Imprimí tu diseño con una impresora inkjet tradicional configurada en alta calidad fotográfica.",
            "Dejá secar la impresión durante unos minutos para que las tintas y el pegamento se estabilicen por completo.",
            "Cortá las figuras con tijera o plotter. El papel cuenta con base plástica y es altamente resistente al troquelado."
        ],
        tips: [
            "Con el nuevo pegamento extra fuerte 'ultraglue', asegurás una adhesión duradera en cualquier superficie lisa.",
            "El material es impermeable y resistente a salpicaduras, lo que lo hace ideal para personalizar termos, botellas y notebooks.",
            "La base de plástico y resistencia del material evita desgarros y protege tus diseños a todo color."
        ]
    },
    {
        id: 3,
        title: "Guía definitiva para sublimar en tazas de cerámica",
        excerpt: "Temperatura, tiempo y presión ideales para lograr estampados nítidos y duraderos en tazas Orca y de cerámica estándar.",
        image: "/product/taza_orca.webp",
        slug: "guia-sublimar-tazas-ceramica",
        category: "Tutoriales",
        readTime: "4 min",
        steps: [
            "Imprimí el diseño en modo espejo sobre papel de sublimación de secado rápido con tintas premium.",
            "Pegá el diseño firmemente a la taza de cerámica utilizando cinta térmica para evitar movimientos durante el prensado.",
            "Precalentá tu máquina de tazas a 180°C (356°F) y ajustá la presión a media-alta.",
            "Insertá la taza y realizá el prensado continuo durante 180 segundos.",
            "Retirá la taza con cuidado y quitá el papel inmediatamente para prevenir el efecto fantasma (ghosting)."
        ],
        tips: [
            "Limpiá siempre la taza con alcohol isopropílico y un paño que no suelte pelusa antes de aplicar el papel. Cualquier partícula de grasa o polvo se hornea en el esmalte y genera motas antiestéticas.",
            "Ajustá bien la presión de la resistencia de la prensa: tiene que hacer contacto firme y parejo sin deformar la cerámica. Si la zona cerca del asa sale pálida, sumá 15-30 segundos o mejorá el ajuste en ese sector.",
            "Usá cinta térmica de buena adherencia: dos tiras verticales (de arriba a abajo) más una en el solape. Evitá que la cinta entre en el área de la imagen para prevenir el ghosting (doble contorno).",
            "No sumerjas la taza en agua fría apenas sale de la prensa — el choque térmico puede generar microfisuras en el esmalte. Dejala enfriar al aire libre sobre una rejilla.",
            "Si trabajás con tazas cónicas, cortá el papel en forma de trapezoide (más angosto de un lado) para que asiente sin pliegues ni canales verticales que arruinen la estampación."
        ]
    },
    {
        id: 4,
        title: "Guía de Confección: Cómo Elegir y Medir tus Remeras",
        excerpt: "Conocé las diferencias entre las telas Spun, Modal y Algodón peinado, y aprendé a tomar las medidas correctas para elegir tu talle sin errores.",
        image: "/TiposDeRemeras.webp",
        slug: "guia-confeccion-medidas-remeras",
        category: "Textiles",
        readTime: "5 min",
        steps: [
            "Identificá el tipo de tela: Spun (100% poliéster tacto algodón) es perfecta para sublimar a todo color. Algodón peinado es ideal para vinilo textil, bordado o DTF.",
            "Colocá una remera que te calce cómoda sobre una superficie completamente plana sin arrugas ni estirarla.",
            "Medí el ancho de axila a axila (A) y el largo desde el punto más alto del hombro hasta el borde inferior (B).",
            "Compará estas medidas con nuestra tabla de talles (para adultos, niños o talles especiales) antes de hacer tu pedido para asegurar el calce ideal."
        ],
        tips: [
            "Las prendas sublimadas pueden tener una pequeña variación del 1-2% en su tamaño debido a la alta temperatura del estampado. Si estás entre dos talles, te aconsejamos elegir el más grande.",
            "Para sublimar sobre remeras de algodón peinado (que no contienen poliéster), es necesario aplicar previamente un aerosol activador como Sublimate o utilizar vinilos sublimables.",
            "Lava siempre las prendas de algodón o spun con agua fría y del revés para preservar la definición y colores del estampado por mucho más tiempo."
        ],
        infographicImage: "/ComoTomarMedidasRemeras.webp"
    }
];
