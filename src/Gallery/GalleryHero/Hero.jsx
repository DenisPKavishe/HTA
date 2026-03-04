import React from 'react';

const categories = ['All', 'Wildlife', 'Beach', 'Mountain', 'Culture'];

export default function GalleryHero({ activeCategory, setActiveCategory }) {
  return (
    <section className="px-6 lg:px-20 py-12 text-center max-w-4xl mx-auto">
      <h1 className="text-slate-900 mt-20 dark:text-slate-100 text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6">
        A Window into <span className="text-sky-400">Tanzania</span>
      </h1>
      <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10">
        From the endless plains of the Serengeti to the turquoise waters of Zanzibar, explore the moments that define the soul of Africa.
      </p>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              activeCategory === category
                ? 'bg-sky-400 text-white shadow-lg shadow-sky-800'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-sky-400 hover:text-white border border-slate-200 dark:border-slate-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}