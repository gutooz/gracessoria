import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gracessoria | Celulares e tecnologia premium",
  description:
    "Loja virtual de celulares, smartphones, smartwatches, fones Bluetooth, acessorios e tablets com frete gratis e parcelamento.",
  keywords: ["celulares", "smartphones", "iphone", "samsung", "xiaomi", "gracessoria"],
  openGraph: {
    title: "Gracessoria",
    description: "Os melhores smartphones com os menores precos.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
