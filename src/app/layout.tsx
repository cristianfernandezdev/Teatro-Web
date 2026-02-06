import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Footer from "./components/Footer";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Teatro Portfolio",
  description: "Archivo de obras teatrales",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={outfit.className}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
