# 🛍️ TiendaDemo - Proyecto Unidad 2

Proyecto educativo completo que implementa **todas las mejoras propuestas** para la Unidad 2 de React/Next.js + Tailwind CSS.

## 🎯 Objetivo

Este proyecto demo fue creado para demostrar la implementación de las 10 mejoras principales:

1. ✅ **Menú de navegación dinámico** - Componente Navbar responsive con enlaces
2. ✅ **Botones personalizados y estados interactivos** - Componente Button con variantes
3. ✅ **Layouts globales** - Layout consistente con app/layout.tsx
4. ✅ **Diseño responsive avanzado** - Breakpoints sm:, md:, lg:, xl:
5. ✅ **Tipografías personalizadas** - Google Fonts (Inter y Poppins)
6. ✅ **Modo oscuro (Dark Mode)** - Toggle con persistencia en localStorage
7. ✅ **Animaciones y transiciones** - Animaciones personalizadas CSS
8. ✅ **Buscador dinámico mejorado** - Búsqueda con debounce (300ms)
9. ✅ **Accesibilidad WCAG 2.2** - ARIA labels, roles semánticos, foco visible
10. ✅ **Optimización de imágenes** - Componente Next.js \`<Image>\`

## 🚀 Tecnologías

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** (Inter, Poppins)

## 📦 Instalación y Uso

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## 🌐 Páginas Implementadas

- **`/`** - Página de inicio con hero section y features
- **`/productos`** - Lista de productos con búsqueda y filtros
- **`/sobre-nosotros`** - Información del proyecto
- **`/contacto`** - Formulario de contacto

## 🎨 Componentes Principales

### `<Navbar />`
Menú de navegación responsive con:
- Enlaces dinámicos generados desde array
- Menú hamburguesa en móviles
- Estados hover, focus y active
- Soporte modo oscuro

### `<Button />`
Botón personalizable con:
- 5 variantes: primary, secondary, success, danger, outline
- 3 tamaños: sm, md, lg
- Estados: hover, focus, active, disabled
- Accesibilidad completa

### `<ProductCard />`
Tarjeta de producto con:
- Imagen optimizada con Next.js Image
- Diseño responsive (sm, md, lg, xl)
- Animaciones hover
- ARIA labels

### `<SearchBar />`
Buscador con:
- Debounce de 300ms
- Botón para limpiar búsqueda
- Estados visuales
- Accesibilidad

### `<DarkModeToggle />`
Toggle de modo oscuro:
- Botón flotante animado
- Persistencia en localStorage
- Transiciones suaves

## 🎨 Características de Diseño

### Responsive Design
- **Mobile First**: sm: (640px), md: (768px), lg: (1024px), xl: (1280px)
- Grid adaptativo: 1 → 2 → 3 → 4 columnas
- Tipografía escalable

### Dark Mode
- Implementado con clases \`dark:\` de Tailwind
- Persiste en localStorage
- Transiciones suaves (300ms)

### Animaciones
Animaciones personalizadas en \`globals.css\`:
- **fadeIn**: Aparición con opacidad
- **slideUp**: Deslizamiento desde abajo
- **slideDown**: Deslizamiento desde arriba
- Transiciones en hover (scale, shadow, translate)

### Accesibilidad
- ✅ Etiquetas ARIA (aria-label, aria-expanded, etc.)
- ✅ Roles semánticos (navigation, article, searchbox)
- ✅ Foco visible con focus:ring
- ✅ Navegación por teclado
- ✅ Contraste de colores WCAG AA
- ✅ Textos alternativos en imágenes

## 📁 Estructura del Proyecto

```
producto-demo/
├── app/
│   ├── layout.tsx           # Layout global con DarkModeProvider
│   ├── page.tsx             # Página de inicio
│   ├── globals.css          # Estilos globales y animaciones
│   ├── productos/
│   │   └── page.tsx         # Página de productos
│   ├── sobre-nosotros/
│   │   └── page.tsx         # Página sobre nosotros
│   └── contacto/
│       └── page.tsx         # Página de contacto
├── components/
│   ├── Navbar.tsx           # Menú de navegación
│   ├── Button.tsx           # Componente de botón
│   ├── ProductCard.tsx      # Tarjeta de producto
│   ├── SearchBar.tsx        # Buscador con debounce
│   ├── DarkModeProvider.tsx # Context para modo oscuro
│   └── DarkModeToggle.tsx   # Toggle de modo oscuro
└── public/                  # Archivos estáticos
```

## 🔍 Características Destacadas

### 1. Búsqueda con Debounce
```typescript
// Espera 300ms después de que el usuario deja de escribir
useEffect(() => {
  const timer = setTimeout(() => {
    onSearch(searchTerm);
  }, 300);
  return () => clearTimeout(timer);
}, [searchTerm]);
```

### 2. Dark Mode con Persistencia
```typescript
// Guarda preferencia en localStorage
const toggleDarkMode = () => {
  const newMode = !darkMode;
  localStorage.setItem('darkMode', String(newMode));
  document.documentElement.classList.toggle('dark');
};
```

### 3. Optimización de Imágenes
```jsx
<Image
  src={product.image}
  alt={product.name}
  fill
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
  priority={false}
/>
```

## 📊 Performance

- ⚡ Carga rápida con Next.js 15
- 🖼️ Imágenes optimizadas automáticamente
- 🔄 Debounce en búsqueda
- 📦 Code splitting automático
- 🎨 CSS optimizado con Tailwind

## 📚 Documentación de Referencia

- [Next.js Routing](https://nextjs.org/docs/app/building-your-application/routing)
- [Tailwind Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Tailwind Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [Next.js Fonts](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Next.js Image](https://nextjs.org/docs/api-reference/next/image)
- [WCAG 2.2 Guidelines](https://www.w3.org/WAI/WCAG22/quickref/)

## 🧪 Pruebas de Accesibilidad

Para probar la accesibilidad:
1. Instalar [axe DevTools](https://www.deque.com/axe/devtools/)
2. Ejecutar audit en cada página
3. Navegar solo con teclado (Tab, Enter, Escape)
4. Probar con lector de pantalla

## 💡 Uso con IA (ChatGPT)

Este proyecto puede ser mejorado con prompts como:

> "Estoy creando un proyecto en Next.js con Tailwind. Quiero mejorar el diseño de mi lista de productos haciéndola más responsiva y accesible. Sugiere ejemplos de código con clases de Tailwind para mejorar la apariencia de las tarjetas de producto, incluyendo hover effects y tipografía atractiva."

## 📝 Licencia

Proyecto educativo - Unidad 2

---

**Creado con ❤️ para aprender React, Next.js y Tailwind CSS**
