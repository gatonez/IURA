import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "khipu | Asesor Jurídico Peruano",
  description: "Asistente legal peruano impulsado por IA local",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body
        className="bg-black-deep text-gray-200 h-screen overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(184,115,51,0.05) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(184,115,51,0.05) 0%, transparent 50%)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
