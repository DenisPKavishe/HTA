import React from 'react';

export default function ApartmentCard({ apartment }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="rounded-custom overflow-hidden mb-6 h-48">
        <img 
          alt={apartment.title} 
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
          src={apartment.imageUrl}
        />
      </div>
      
      <h3 className="text-lg font-bold mb-2">{apartment.title}</h3>
      
      <div className="flex items-center gap-4 mb-4 text-xs text-gray-500 uppercase tracking-wide">
        {apartment.features.map((feature, index) => (
          <React.Fragment key={index}>
            <span>{feature}</span>
            {index < apartment.features.length - 1 && <span>•</span>}
          </React.Fragment>
        ))}
      </div>
      
      <p className="text-gray-600 text-sm mb-6">{apartment.description}</p>
      
      <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
        <span className="font-bold text-sky-400">From ${apartment.price}/night</span>
        <button className="text-sky-400 font-bold text-sm hover:underline transition-all">
          Book Stay →
        </button>
      </div>
    </div>
  );
}