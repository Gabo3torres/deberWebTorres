'use client';

import { useState, useCallback } from 'react';
import ProductCard, { Product } from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import Button from '@/components/Button';

// Mock data de productos
const allProducts: Product[] = [
  {
    id: 1,
    name: 'Laptop Pro 15"',
    price: 1299.99,
    description: 'Potente laptop para profesionales con procesador de última generación y pantalla retina.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop',
    category: 'Electrónica',
  },
  {
    id: 2,
    name: 'Smartphone X',
    price: 899.00,
    description: 'El smartphone más avanzado con cámara de 108MP y batería de larga duración.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop',
    category: 'Electrónica',
  },
  {
    id: 3,
    name: 'Auriculares Bluetooth',
    price: 199.99,
    description: 'Auriculares inalámbricos con cancelación de ruido activa y audio de alta fidelidad.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop',
    category: 'Audio',
  },
  {
    id: 4,
    name: 'Smartwatch Elite',
    price: 349.99,
    description: 'Reloj inteligente con monitoreo de salud 24/7 y resistencia al agua.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=400&fit=crop',
    category: 'Wearables',
  },
  {
    id: 5,
    name: 'Cámara Profesional',
    price: 2499.99,
    description: 'Cámara DSLR profesional con sensor full-frame y video 4K.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=400&fit=crop',
    category: 'Fotografía',
  },
  {
    id: 6,
    name: 'Tablet Pro 12"',
    price: 799.99,
    description: 'Tablet versátil ideal para creativos y profesionales con stylus incluido.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=400&fit=crop',
    category: 'Electrónica',
  },
  {
    id: 7,
    name: 'Monitor 4K 27"',
    price: 549.99,
    description: 'Monitor ultra HD con colores vibrantes y tasa de refresco de 144Hz.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=400&fit=crop',
    category: 'Accesorios',
  },
  {
    id: 8,
    name: 'Teclado Mecánico RGB',
    price: 149.99,
    description: 'Teclado mecánico para gaming con iluminación RGB personalizable.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=400&fit=crop',
    category: 'Accesorios',
  },
];

export default function ProductosPage() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(allProducts.map(p => p.category)))];

  const handleSearch = useCallback((query: string) => {
    const lowercaseQuery = query.toLowerCase();
    const filtered = allProducts.filter(product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery)
    );
    setFilteredProducts(filtered);
  }, []);

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    if (category === 'Todos') {
      setFilteredProducts(allProducts);
    } else {
      setFilteredProducts(allProducts.filter(p => p.category === category));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 animate-slideDown">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 font-poppins">
          Nuestros Productos
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Descubre nuestra selección de productos premium con tecnología de última generación
        </p>
      </div>

      {/* Search Bar */}
      <div className="animate-slideUp">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap gap-2 sm:gap-3 justify-center" role="group" aria-label="Filtros por categoría">
        {categories.map(category => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'primary' : 'outline'}
            size="sm"
            onClick={() => handleCategoryFilter(category)}
            className="transition-all duration-200 hover:scale-105"
            aria-pressed={selectedCategory === category}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          role="list"
          aria-label="Lista de productos"
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-slideUp"
              style={{ animationDelay: `${index * 0.05}s` }}
              role="listitem"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 animate-fadeIn">
          <div className="text-gray-400 dark:text-gray-600 mb-4">
            <svg
              className="mx-auto h-16 w-16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No se encontraron productos
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Intenta con una búsqueda diferente o explora todas las categorías
          </p>
        </div>
      )}

      {/* Product Count */}
      <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
        Mostrando {filteredProducts.length} de {allProducts.length} productos
      </div>
    </div>
  );
}
