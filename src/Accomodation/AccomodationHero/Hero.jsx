import React from 'react';

export default function AccommodationHero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center text-center px-4 bg-gradient-to-r from-secondary/60 to-secondary/40 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920')"
      }}
    >
      <div className="absolute inset-0 bg-secondary/40"></div>
      <div className="relative z-10 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
          Tailored Accommodations in Tanzania
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md">
          From the vibrant pulse of Arusha to the pristine white sands of Zanzibar, we curate the perfect stay for your African adventure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#luxury" 
            className="bg-white text-sky-800 px-8 py-3 rounded-lg font-bold hover:bg-sky-400 hover:text-white transition-all"
          >
            Explore Luxury
          </a>
          <a 
            href="#apartments" 
            className="bg-sky-400 text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all"
          >
            View Serviced Stays
          </a>
        </div>
      </div>
    </section>
  );
}