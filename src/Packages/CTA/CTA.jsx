import React from 'react';

export default function PackageCTA() {
  return (
    <section className="mt-24 mb-5 p-8 md:p-16 rounded-3xl bg-slate-900 dark:bg-primary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      
      <div className="relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white dark:text-primary mb-6">
          Ready for your dream safari?
        </h2>
        <p className="text-white/80 dark:text-slate-300 text-lg mb-10 max-w-xl mx-auto">
          Our specialists are ready to craft a custom itinerary that fits your budget and travel goals.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-sky-400 text-slate-900 px-10 py-4 rounded-xl font-black text-lg transition-transform hover:scale-105">
            Get a Custom Quote
          </button>
          <a href="https://wa.me/255746965913">
          <button className="border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 px-10 py-4 rounded-xl font-black text-lg transition-all">
            WhatsApp Us
          </button>
          </a>
        </div>
      </div>
    </section>
  );
}