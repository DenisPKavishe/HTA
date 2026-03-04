import React, { useState } from 'react';

export default function GalleryItem({ item }) {
  const [isHovered, setIsHovered] = useState(false);

  // Determine row span based on size
  const rowSpanClass = 
    item.size === 'tall' ? 'row-span-3' : 
    item.size === 'wide' ? 'row-span-2' : 
    'row-span-1';

  return (
    <div
      className={`group relative overflow-hidden rounded-xl ${rowSpanClass} bg-slate-200 dark:bg-slate-800`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        src={item.imageUrl}
        alt={item.title}
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 flex flex-col justify-end p-6 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-SKY-400 text-xs font-bold uppercase tracking-widest mb-1">
          {item.category}
        </span>
        <h3 className="text-white text-xl font-bold">{item.title}</h3>
        <button className="mt-3 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary transition-colors">
          <span className="material-symbols-outlined text-lg">zoom_in</span>
        </button>
      </div>
    </div>
  );
}