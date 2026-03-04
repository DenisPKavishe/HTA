import React from 'react';
import AirbnbCard from './AirbnbCard';

const airbnbs = [
  {
    id: 1,
    title: 'Eco-Treehouse Retreat',
    description: 'Nestled in the lush greenery of Arusha, this sustainable treehouse offers a unique, tranquil connection with nature.',
    price: 85,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuaqW-QUQvshgRmxOp3u-B_WUGJgXm_X6v1grDTriceiwIXPEAoKw6HoFbTnJM7Y_bOm4w_A6ci9Gb8TS_QLESpNfcwCYnEuRgpnEcIG3kAnY1zmBR5WA9CYw55gOBMvZ79cZqfUbZe9WP0t17EYSnkrLQAbF52WquQB32XeR-gYQTE610SkNf30ktm9lqwEw1FKwbaSIATsQcj189QtSe8Go-JV6n8yOx1Z2begNQJFKhnTIrWN3H7pY_x9agipEJij_1DWbMoP8'
  },
  {
    id: 2,
    title: 'Stone Town Artisan Loft',
    description: 'Immerse yourself in history with this beautifully restored apartment in the heart of Stone Town, Zanzibar.',
    price: 110,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj5TTG32SqvuDv2Z5JJDTocKU8H1qijrBdVsJ5wZRsiWEURr5e_bbRwPNHrrY50fkvNWGFiO--KU_xZOPis2TA8uC3ODRHOOF5r57rOv3aQTo8OowDPy2_j5IcSJA5PzdQPOU5VcYgaWC9kuAzs4YksCD43Hk6IUz-wkJIQu7furRPGDc4k7Utxf1tF7v-U1hB7WD7BCvDCfK7pG3Jtlo6BIH83_l_MEZ7WlqDZdApnr98vetookURC1zmdw9eYI5ibFAfM6XQ9Lk'
  }
];

export default function AuthenticAirbnbs() {
  return (
    <section className="py-24 bg-white" id="airbnbs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-extrabold mb-2">Authentic Airbnbs</h2>
          <div className="h-1.5 w-20 bg-sky-400 rounded-full mb-4"></div>
          <p className="text-gray-600">Experience a 'home-away-from-home' with local charm and unique designs.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {airbnbs.map((airbnb) => (
            <AirbnbCard key={airbnb.id} airbnb={airbnb} />
          ))}
        </div>
      </div>
    </section>
  );
}