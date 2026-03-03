import React from 'react';

export default function PackageCard({ 
  badge, 
  title, 
  price, 
  duration, 
  features, 
  isFeatured = false,
  buttonText 
}) {
  const cardClasses = isFeatured 
    ? "bg-white dark:bg-slate-800 rounded-xl border-2 border-primary p-6 flex flex-col relative shadow-xl"
    : "bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col";

  return (
    <div className={cardClasses}>
      {isFeatured && (
        <div className="absolute -top-3 right-4 bg-sky-400 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
          Iconic
        </div>
      )}
      
      <div className="mb-4">
        <span className="bg-sky-200 text-sky-400 text-[10px] uppercase font-black px-2 py-1 rounded-full tracking-wider">
          {badge}
        </span>
        <h3 className="text-xl font-bold mt-2">{title}</h3>
      </div>

      <div className="mb-6">
        <span className="text-3xl font-black">${price.toLocaleString()}</span>
        <span className="text-slate-500 text-sm font-medium"> / {duration}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2 text-sm">
            <span className="material-symbols-outlined text-sky-400 text-lg">check_circle</span>
            {feature}
          </li>
        ))}
      </ul>

      <button className={`w-full py-3 font-bold rounded-lg transition-all text-sm ${
        isFeatured 
          ? 'bg-sky-400 text-slate-900 hover:shadow-lg' 
          : 'bg-slate-100 dark:bg-slate-700 hover:bg-sky-400 hover:text-slate-900'
      }`}>
        {buttonText}
      </button>
    </div>
  );
}