import React from 'react';

export default function AirbnbCard({ airbnb }) {
  return (
    <div className="flex flex-col md:flex-row bg-accent rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
        <img 
          alt={airbnb.title} 
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" 
          src={airbnb.imageUrl}
        />
      </div>
      
      <div className="md:w-1/2 p-8 flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-4">{airbnb.title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{airbnb.description}</p>
        
        <div className="mt-auto">
          <p className="text-xl font-bold text-sky-400 mb-4">From ${airbnb.price}/night</p>
          <button className="bg-sky-400 text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all w-full md:w-auto">
            Book Stay
          </button>
        </div>
      </div>
    </div>
  );
}