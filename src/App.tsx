import { useCallback, useEffect, useState } from "react";
import type { Navigate, View } from "@/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import MenuPage from "@/pages/Menu";
import AboutPage from "@/pages/About";
import OrderPage from "@/pages/Order";

const TITLES: Record<View, string> = {
  home: "Mira's Cottage Bakery — Artisan Bakery in San Marcos, Texas",
  menu: "Menu — Mira's Cottage Bakery · San Marcos, TX",
  about: "Our Story — Mira's Cottage Bakery · San Marcos, TX",
  order: "Custom Orders & Inquiries — Mira's Cottage Bakery · San Marcos, TX",
};

export default function App() {
  const [view, setView] = useState<View>("home");
  const [hash, setHash] = useState<string | null>(null);
  const [prefill, setPrefill] = useState<string | null>(null);

  const navigate = useCallback<Navigate>((v, h = null, item = null) => {
    setView(v);
    setHash(h);
    setPrefill(item);
  }, []);

  useEffect(() => {
    document.title = TITLES[view];
    const t = setTimeout(() => {
      if (hash) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0 });
      }
    }, 80);
    return () => clearTimeout(t);
  }, [view, hash]);

  return (
    <div className="grain min-h-screen bg-cream text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
      >
        Skip to content
      </a>
      <Nav view={view} onNavigate={navigate} />
      <main id="main">
        {view === "home" && <Home onNavigate={navigate} />}
        {view === "menu" && <MenuPage onNavigate={navigate} />}
        {view === "about" && <AboutPage onNavigate={navigate} />}
        {view === "order" && (
          <OrderPage onNavigate={navigate} prefill={prefill} onClearPrefill={() => setPrefill(null)} />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
