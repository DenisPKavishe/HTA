import React from 'react';

export default function PrivacyHero() {
  return (
    <section className="relative h-[500px] sm:h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBEPlNX36docmMWm1sR2tFgOqfS8TTipyrQdD8cPgmzgJaxAI56XukvUu1_zec5tAbt8LsHfeSFfClgMfKnTPTkTh2D2HYfWswxrCF3hzgDXLr5TuBIIDOQNOjYLHIUZJI6ppgc3ptcptWumljsGk9GDgpE52Vj2XlQd1OhJHHMe-UNdY5KheZp5WjffDdL6YabuFwIEe7BKs8FQ5Pv561BeMU__36hOtpMovPhNlwkYlA1dciZ82pKHNtBmCDUs9patA3i-0KiyM"
          alt="Golden African savannah sunset with acacia trees"
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="relative mt-30 z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-200 border border-sky-400 text-sky-400 text-xs font-bold uppercase tracking-widest mb-4">
          <span className="material-symbols-outlined text-sm">security</span>
          Trust & Safety
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">Privacy Policy</h1>
        <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          At HedescoToursAgency, your privacy is our priority. We are committed to protecting your personal data and being transparent about how we use it.
        </p>
      </div>
    </section>
  );
}