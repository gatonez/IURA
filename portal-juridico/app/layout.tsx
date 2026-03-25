import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IURA — Estudio Jurídico | Lima, Perú",
  description: "Estudio Jurídico IURA. Asesoría legal especializada en derecho civil, penal, laboral, comercial, tributario y administrativo. Lima, Perú.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-sand antialiased">
        {children}
      </body>
    </html>
  );
}
