import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { DarkModeProvider } from "@/components/DarkModeProvider";
import Navbar from "@/components/Navbar";
import DarkModeToggle from "@/components/DarkModeToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TiendaDemo - Proyecto React/Next.js",
  description: "Proyecto demo con todas las mejoras de la Unidad 2: navegación dinámica, modo oscuro, diseño responsive, accesibilidad WCAG 2.2 y más",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}
      >
        <DarkModeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <DarkModeToggle />
            <main className="flex-grow">
              {children}
            </main>
            <footer className="bg-white dark:bg-gray-900 shadow-inner mt-12 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <p className="text-center text-gray-600 dark:text-gray-400">
                  © 2025 TiendaDemo - Proyecto educativo Unidad 2
                </p>
              </div>
            </footer>
          </div>
        </DarkModeProvider>
      </body>
    </html>
  );
}
