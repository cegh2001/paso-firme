import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paso Firme",
  description: "Guía didáctica de entrenamiento de fuerza segura en casa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
