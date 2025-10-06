import Button from '@/components/Button';
import Link from 'next/link';

export default function SobreNosotros() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center mb-12 animate-slideDown">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4 font-poppins">
          Sobre Nosotros
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
          Proyecto educativo de la Unidad 2
        </p>
      </div>

      <div className="space-y-8 animate-slideUp">
        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 font-poppins">
            📚 Objetivo del Proyecto
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Este proyecto demo ha sido creado con el propósito de implementar y demostrar todas las mejoras
            propuestas en la Unidad 2 del curso de React/Next.js con Tailwind CSS.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Cada funcionalidad ha sido desarrollada siguiendo las mejores prácticas y estándares modernos
            de desarrollo web, incluyendo accesibilidad WCAG 2.2, optimización de rendimiento y diseño responsive.
          </p>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 font-poppins">
            ✨ Funcionalidades Implementadas
          </h2>
          <ul className="space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Menú de navegación dinámico:</strong> Componente responsive con enlaces a todas las páginas</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Botones personalizados:</strong> Estados interactivos con hover, focus, active y disabled</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Layout global:</strong> Diseño consistente en todas las páginas con app/layout.tsx</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Diseño responsive avanzado:</strong> Breakpoints sm:, md:, lg:, xl: para todas las pantallas</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Tipografías personalizadas:</strong> Google Fonts (Inter y Poppins) integradas</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Modo oscuro (Dark Mode):</strong> Toggle funcional con persistencia en localStorage</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Animaciones y transiciones:</strong> Animaciones personalizadas (fadeIn, slideUp, slideDown)</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Buscador dinámico mejorado:</strong> Filtrado con debounce para optimizar rendimiento</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Accesibilidad WCAG 2.2:</strong> ARIA labels, roles semánticos y foco visible</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3 text-xl">✓</span>
              <span><strong>Optimización de imágenes:</strong> Uso del componente {'<Image>'} de Next.js</span>
            </li>
          </ul>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 font-poppins">
            🛠️ Stack Tecnológico
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
            <div>
              <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">Frontend</h3>
              <ul className="space-y-1">
                <li>• Next.js 15 (App Router)</li>
                <li>• React 19</li>
                <li>• TypeScript</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">Estilos</h3>
              <ul className="space-y-1">
                <li>• Tailwind CSS</li>
                <li>• Google Fonts (Inter, Poppins)</li>
                <li>• CSS Custom Animations</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="text-center pt-6">
          <Link href="/productos">
            <Button variant="primary" size="lg">
              Explorar Productos
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
