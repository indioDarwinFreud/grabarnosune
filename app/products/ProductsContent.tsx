"use client";

import { useState, Suspense, useEffect } from "react";
import { createPortal } from "react-dom";
import { productsData, blogPosts } from "@/data";
import { Search as SearchIcon, X } from "lucide-react";
import Image from "next/image";

import { useSearchParams } from "next/navigation";
import FadeIn from "@/components/ui/FadeIn";
import ProductCard from "@/components/cards/ProductCard";
import GuideModal from "@/components/ui/GuideModal";
import ProductModal from "@/components/ui/ProductModal";
import type { BlogPost, Product } from "@/types";

const categories = [
    "Todas",
    "Cerámica",
    "Textil",
    "Polímero",
    "Insumos para estampar",
    "Cartón",
    "Papeles especiales",
    "Plástico",
    "Madera",
    "Acero / Aluminio"
];

function ProductsContent() {
    const searchParams = useSearchParams();
    const queryCategory = searchParams.get("category");
    const querySearch = searchParams.get("search");

    const getInitialCategory = () => {
        if (!queryCategory) return "Todas";
        const qLower = queryCategory.toLowerCase();
        const matched = categories.find(c => {
            const cLower = c.toLowerCase();
            return cLower === qLower || (qLower === "acero" && cLower.includes("acero"));
        });
        return matched || "Todas";
    };

    const [activeCategory, setActiveCategory] = useState<string>(getInitialCategory);
    const [searchTerm, setSearchTerm] = useState<string>(() => querySearch || "");
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeGuide, setActiveGuide] = useState<BlogPost | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (queryCategory) {
            const qLower = queryCategory.toLowerCase();
            const matchedCat = categories.find(c => {
                const cLower = c.toLowerCase();
                return cLower === qLower || (qLower === "acero" && cLower.includes("acero"));
            });
            if (matchedCat) {
                setActiveCategory(matchedCat);
            }
        } else {
            setActiveCategory("Todas");
        }
        if (querySearch !== null) {
            setSearchTerm(querySearch);
        } else {
            setSearchTerm("");
        }
    }, [queryCategory, querySearch]);

    const filteredProducts = productsData.filter(product => {
        const fullText = `${product.title} ${product.description} ${product.location || ''} ${product.category || ''}`.toLowerCase();
        const matchesSearch = searchTerm === "" || fullText.includes(searchTerm.toLowerCase());
        
        let matchesCategory = activeCategory === "Todas";
        if (!matchesCategory) {
            const catLower = activeCategory.toLowerCase();
            if (catLower === "cerámica" || catLower === "ceramica") {
                matchesCategory = product.category === "Cerámica" || product.category === "Ceramica";
            } else if (catLower === "madera") {
                matchesCategory = product.category === "Madera";
            } else if (catLower === "textil") {
                matchesCategory = product.category === "Textiles" || product.category === "Textil";
            } else if (catLower === "polímero" || catLower === "polimero") {
                matchesCategory = product.category === "Polímero" || product.category === "Polimero";
            } else if (catLower === "insumos para estampar") {
                matchesCategory = product.category === "Insumos" || product.category === "Papeles especiales";
            } else if (catLower === "cartón" || catLower === "carton") {
                matchesCategory = product.category === "Cartón" || product.category === "Carton";
            } else if (catLower === "papeles especiales") {
                matchesCategory = product.category === "Papeles especiales" || 
                    (product.category === "Insumos" && (
                        product.title.toLowerCase().includes("papel") || 
                        product.title.toLowerCase().includes("winky") || 
                        product.title.toLowerCase().includes("holofan") ||
                        product.title.toLowerCase().includes("sublistick") ||
                        product.title.toLowerCase().includes("tatufan")
                    ));
            } else if (catLower === "plástico" || catLower === "plastico") {
                matchesCategory = product.category === "Plástico" || product.category === "Plastico";
            } else if (catLower.includes("acero")) {
                matchesCategory = product.category === "Acero" || product.category === "Aluminio" || product.category === "Acero / Aluminio";
            } else {
                matchesCategory = product.category?.toLowerCase() === catLower;
            }
        }
        return matchesSearch && matchesCategory;
    });

    const handleGuideClick = (slug: string) => {
        const guide = blogPosts.find(p => p.slug === slug) ?? null;
        setActiveGuide(guide);
    };

    return (
        <div className="min-h-screen relative">
            <div className="relative z-10 container mx-auto px-4 pt-32 pb-24">
                <FadeIn direction="down">
                    <div className="text-center mb-12 relative z-10 py-8">
                        <h1 className="text-5xl md:text-7xl font-brizel uppercase tracking-wide mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary via-gray-900 to-primary drop-shadow-sm">
                            Nuestros Productos
                        </h1>
                        <p className="text-xl max-w-2xl mx-auto drop-shadow-sm font-sans"
                            style={{ color: 'var(--card-body)' }}>
                            Explorá nuestro catálogo de insumos para sublimación y regalos personalizados.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="flex flex-col md:flex-row gap-4 mb-6 max-w-2xl mx-auto p-2 backdrop-blur-md rounded-2xl border shadow-md"
                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-muted)' }}>
                        <div className="flex-1 relative group">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 group-hover:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Buscar insumos o personalizados..."
                                className="w-full bg-transparent border-none rounded-xl py-4 pl-12 pr-4 focus:outline-none placeholder-gray-400 font-sans"
                                style={{ color: 'var(--card-title)' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Filtros por categoría */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                                    activeCategory === cat
                                        ? "bg-primary text-white border-primary shadow-md"
                                        : "hover:border-primary/50 hover:text-primary"
                                }`}
                                style={activeCategory !== cat ? { backgroundColor: 'var(--card-bg)', color: 'var(--card-title)', borderColor: 'var(--card-muted)' } : undefined}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product, index) => (
                        <FadeIn key={`product-${product.id}`} delay={index * 0.05} direction="up" className="h-full">
                            <ProductCard
                                product={product}
                                onImageClick={() => setSelectedProduct(product)}
                                onProductClick={(prod) => setSelectedProduct(prod)}
                                onGuideClick={handleGuideClick}
                            />
                        </FadeIn>
                    ))}
                </div>

                {/* Section: Guías de Talles y Medidas */}
                {(activeCategory === "Todas" || activeCategory === "Textil") && (
                    <div className="mt-24 border-t border-gray-200/60 pt-16">
                        <FadeIn>
                            <div className="flex flex-col items-center mb-12">
                                <h2 className="text-3xl md:text-5xl font-brizel text-center mb-4 text-gray-900 drop-shadow-sm uppercase tracking-wide">
                                    Guías de <span className="text-primary">Talles & Medidas</span>
                                </h2>
                                <p className="text-gray-600 text-sm md:text-base font-medium text-center max-w-md">
                                    Hacé clic en cualquiera de nuestras fichas de medidas y telas para verlas en alta definición.
                                </p>
                                <div className="w-16 h-1 bg-primary rounded-full mt-4"></div>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {infoGuides.map((guide, idx) => (
                                <FadeIn key={guide.id} delay={idx * 0.05} direction="up" className="h-full">
                                    <div 
                                        className="p-5 rounded-2xl border shadow-sm hover:shadow-[0_10px_25px_rgba(113,0,122,0.04)] transition-all duration-300 flex flex-col justify-between group cursor-pointer backdrop-blur-md"
                                        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--card-muted)' }}
                                        onClick={() => setSelectedImage(guide.image)}
                                    >
                                        <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 bg-neutral-50/50 border border-gray-100 flex items-center justify-center p-2">
                                            <div className="relative w-full h-full transform group-hover:scale-[1.02] transition-transform duration-500">
                                                <Image
                                                    src={guide.image}
                                                    alt={guide.title}
                                                    fill
                                                    className="object-contain"
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <span className="inline-block bg-primary/10 text-primary text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider mb-2">
                                                {guide.category}
                                            </span>
                                            <h3 className="font-bold text-base group-hover:text-primary transition-colors mb-1"
                                                style={{ color: 'var(--card-title)' }}>
                                                {guide.title}
                                            </h3>
                                            <p className="text-xs leading-relaxed font-sans font-medium"
                                                style={{ color: 'var(--card-muted)' }}>
                                                {guide.description}
                                            </p>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Image Modal */}
            {mounted && selectedImage && createPortal(
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 transition-all duration-300 animate-in fade-in"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl w-full h-full max-h-[90vh] flex items-center justify-center">
                        <button
                            className="absolute top-2 right-2 md:-top-12 md:right-0 z-50 p-2 bg-black/50 md:bg-transparent rounded-full md:rounded-none text-white md:text-white/50 hover:text-white hover:bg-black/70 md:hover:bg-transparent transition-all backdrop-blur-sm md:backdrop-blur-none cursor-pointer"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Cerrar vista previa"
                        >
                            <X size={32} />
                        </button>
                        <Image
                            src={selectedImage}
                            alt="Vista Previa"
                            fill
                            className="object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                            sizes="100vw"
                        />
                    </div>
                </div>,
                document.body
            )}

            {/* Product Detail Modal (2 Columnas: Foto + Ficha Técnica) */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

            {/* Guide Modal */}
            {activeGuide && (
                <GuideModal
                    guide={activeGuide}
                    onClose={() => setActiveGuide(null)}
                />
            )}
        </div>
    );
}

interface InfoGuide {
    id: number;
    title: string;
    description: string;
    image: string;
    category: string;
}

const infoGuides: InfoGuide[] = [
    {
        id: 1,
        title: "Guía de Medidas (Remeras)",
        description: "Cómo medir una remera para elegir el talle correcto sin errores.",
        image: "/ComoTomarMedidasRemeras.webp",
        category: "Talles"
    },
    {
        id: 2,
        title: "Tabla de Talles Adultos Unisex",
        description: "Medidas exactas de ancho y largo de axila a axila para remeras de adulto.",
        image: "/product/TABLA DE TALLES ADULTOS UNISEX.webp",
        category: "Talles"
    },
    {
        id: 3,
        title: "Tabla de Talles Niños",
        description: "Medidas de ancho y largo por talle (4 al 12) para remeras infantiles.",
        image: "/TallesNiños.webp",
        category: "Talles"
    },
    {
        id: 4,
        title: "Tipos de Telas y Estampado",
        description: "Diferencias entre Spun y Modal para sublimar y personalizar.",
        image: "/TiposDeRemeras.webp",
        category: "Telas"
    },
    {
        id: 5,
        title: "Ficha de Telas para Sublimar",
        description: "Especificaciones de peso y composición de nuestras telas de remera.",
        image: "/TipoRemeraParaSublimar.webp",
        category: "Materiales"
    },
    {
        id: 6,
        title: "Detalles de Cuello Estándar",
        description: "Información de costuras, hilados y tapacosturas de remeras.",
        image: "/TipoRemeraSublimarCuelloEstandar.webp",
        category: "Calidad"
    },
    {
        id: 7,
        title: "Catálogo e Hilados Textil",
        description: "Detalles y opciones de remeras listas para personalizar.",
        image: "/CatalogoRemeras.webp",
        category: "Confección"
    }
];

export default function ProductsPageWrapper() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-primary">Cargando productos...</div>}>
            <ProductsContent />
        </Suspense>
    );
}
