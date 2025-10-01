import type { Metadata } from "next";
import "./globals.css";
// Fuentes
import { Montserrat, Lato } from "next/font/google";
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "700"] });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "DSS Taller mecánico",
  description: "Sistema de soporte a la decisión para un taller mecánico",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-black/95 text-gray-100 ${montserrat.className}`}
      >
        {children}
      </body>
    </html>
  );
}
