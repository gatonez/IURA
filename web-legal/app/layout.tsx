import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IURA AI — Asistente Jurídico Peruano",
  description: "Asistente jurídico inteligente del Estudio IURA. Consultas sobre legislación y derecho peruano.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-sand h-screen overflow-hidden">
        {children}
      </body>
    </html>
  );
}
