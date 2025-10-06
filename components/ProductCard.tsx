import Image from 'next/image';
import Button from './Button';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 focus-within:ring-2 focus-within:ring-blue-500"
      role="article"
      aria-label={`Producto: ${product.name}`}
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden bg-gray-200 dark:bg-gray-700">
        <Image
          src={product.image}
          alt={`Imagen del producto ${product.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          priority={false}
        />
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 md:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 font-poppins">
          {product.name}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-4 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 font-poppins">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">USD</span>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full sm:w-auto animate-fadeIn"
            aria-label={`Agregar ${product.name} al carrito`}
          >
            Agregar al carrito
          </Button>
        </div>
      </div>
    </article>
  );
}
