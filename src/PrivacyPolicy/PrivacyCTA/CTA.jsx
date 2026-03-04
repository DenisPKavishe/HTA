import React from 'react';

export default function PrivacyCTA() {
  return (
    <section className="bg-slate-100 dark:bg-slate-900/50 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto">
          Our team is happy to clarify any privacy concerns you may have regarding your Tanzanian adventure.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-sky-400 text-white px-8 py-4 rounded-xl font-bold hover:bg-sky-400 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">mail</span>
            Contact Privacy Team
          </button>
          <button className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">help</span>
            Help Center
          </button>
        </div>
      </div>
    </section>
  );
}