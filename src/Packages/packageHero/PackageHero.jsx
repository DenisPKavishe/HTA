import React from 'react';

export default function PackageHero() {
  return (
    <section className="relative h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-900/40 z-10" />
        <img 
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsuvTyx9dd7dyny37ZvqbMlesCY_v7wsHjk-3uoSWNGZg4Z6469rgYfcKPhgU6LF-eS1ZdrmmJjitSE8oMWBi6rhXBM6zisnzqv7_bvSt1sG5pJDBgU63naAQPhGfijgKcHSUnR2ChNuZuI6WOzupXyM-m-1fyPhl3v2hCJxTCMtYvur48c8vQQMNONgkcd1SLGh5lYuAPz7_IFljgBuLmc9nwLtpq9UHTCh0CqM4IZSizycRqxnXPaED1VzPJz4ADOFF0MMrMwpg"
          alt="Vast golden savanna landscape at sunset with acacia tree"
        />
      </div>
      
      <div className="relative z-20 max-w-3xl mt-20">
        <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4">
          Safari Packages & Pricing
        </h1>
        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl mx-auto">
          Transparent pricing for unforgettable Tanzanian adventures. No hidden fees, just pure value for your bucket-list journey.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a 
            href="#packages" 
            className="bg-sky-400 text-slate-900 px-8 py-3 rounded-lg font-bold transition-transform hover:scale-105"
          >
            View All Packages
          </a>
        </div>
      </div>
    </section>
  );
}