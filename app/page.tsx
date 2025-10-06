import Link from 'next/link';
import Button from '@/components/Button';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Hero Section */}
      <section className="text-center mb-16 sm:mb-24 animate-slideDown">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 font-poppins">
          Bienvenido a <span className="text-blue-600 dark:text-blue-400">TiendaDemo</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Proyecto educativo completo con todas las mejoras de la Unidad 2
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/productos">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Ver Productos
            </Button>
          </Link>
          <Link href="/sobre-nosotros">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Sobre Nosotros
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp">
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Navegación Dinámica
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Menú responsive con enlaces dinámicos y optimizado para todos los dispositivos.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Modo Oscuro
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Toggle de modo oscuro implementado con persistencia en localStorage.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp" style={{ animationDelay: '0.2s' }}>
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Diseño Responsive
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Breakpoints avanzados (sm, md, lg, xl) para una experiencia óptima en cualquier pantalla.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Búsqueda con Debounce
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Sistema de búsqueda inteligente que optimiza el rendimiento con debouncing.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Animaciones CSS
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Transiciones suaves y animaciones personalizadas para una mejor UX.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slideUp" style={{ animationDelay: '0.5s' }}>
          <div className="text-blue-600 dark:text-blue-400 mb-4">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-poppins">
            Accesibilidad WCAG 2.2
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Implementación completa de estándares de accesibilidad con ARIA labels.
          </p>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 rounded-2xl p-8 sm:p-12 text-white animate-fadeIn">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-poppins">
          Tecnologías Utilizadas
        </h2>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-base sm:text-lg">
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
            Next.js 15
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
            React 19
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
            Tailwind CSS
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
            TypeScript
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/30 transition-colors duration-200">
            Google Fonts
          </span>
        </div>
      </section>
    </div>
  );
}
