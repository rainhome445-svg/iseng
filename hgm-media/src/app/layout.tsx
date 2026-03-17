import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";

// Gunakan font Inter untuk nuansa media/berita yang bersih
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HGM Media | Crypto News, Data & Research",
  description: "HGM Media provides breaking crypto news, exclusive research, and institutional-grade data for digital asset markets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-black antialiased`}>
        {/* Ticker Harga Crypto di paling atas */}
        <Ticker />

        {/* Header/Navbar Utama */}
        <Header />

        {/* Konten Halaman (seperti Hero, Grid dll dari page.tsx) */}
        {children}

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
