import { useState } from "react";
import Footer from "../Landing Page/Footer/Footer";
import FloatingButtons from "../Landing Page/FloatingButtons/FloatingButton";
import GalleryGrid from "./GalleryGrid/GalleryGrid";
import GalleryHero from "./GalleryHero/Hero";
import GalleryCTA from "./GalleryCTA/GalleryCTA";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="layout-container flex h-full grow flex-col">
      <GalleryHero activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <main className="flex-1">
        <GalleryGrid activeCategory={activeCategory} />
        <GalleryCTA />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}