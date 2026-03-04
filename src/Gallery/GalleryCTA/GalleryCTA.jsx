import React from 'react';
import { Link } from 'react-router-dom';

export default function GalleryCTA() {
  return (
    <section className="mx-6 lg:mx-20 mb-20 bg-sky-100 dark:bg-sky-100 rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
      
      <h2 className="text-slate-900 dark:text-slate-100 text-3xl md:text-5xl font-black mb-6">
        Ready to start your journey?
      </h2>
      <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-xl mx-auto">
        Every photo tells a story, but nothing compares to the real experience. Join us for a safari of a lifetime.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link to="/book-now">
          <button className="w-full sm:w-auto bg-sky-400 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-sky-800 transition-all flex items-center justify-center gap-2">
            Plan My Trip
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </Link>
        <Link to="/itineraries">
          <button className="w-full sm:w-auto bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-10 py-4 rounded-xl font-bold text-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            View Itineraries
          </button>
        </Link>
      </div>
    </section>
  );
}