import Hero from "@/components/Hero";
import NewsGrid from "@/components/NewsGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/*
        Header, Ticker, dan Footer akan dimasukkan di layout.tsx
        supaya muncul di semua halaman.
      */}

      {/* Hero Section: Berisi artikel breaking news & list terbaru di sampingnya */}
      <Hero />

      {/* Batas visual antar section (opsional, untuk gaya portal berita) */}
      <div className="container mx-auto px-4 lg:px-8">
         <hr className="border-gray-200" />
      </div>

      {/* Grid Berita Trending & Sidebar Pro */}
      <NewsGrid />

    </main>
  );
}
