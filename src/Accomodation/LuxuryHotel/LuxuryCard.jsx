import React from 'react';

export default function LuxuryCard({ hotel }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          alt={hotel.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          src={hotel.imageUrl}
        />
        <div className="absolute top-4 left-4 bg-sky-400 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
          {hotel.location}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex text-yellow-400 mb-2">
          {[...Array(hotel.rating)].map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
        <h3 className="text-xl font-bold mb-2">{hotel.title}</h3>
        <p className="text-gray-500 text-sm mb-4">{hotel.description}</p>
        
        <div className="flex items-center justify-between mt-6">
          <span className="text-lg font-bold text-sky-400">From ${hotel.price}/night</span>
          <button className="border-2 border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors">
            Book Stay
          </button>
        </div>
      </div>
    </div>
  );
}