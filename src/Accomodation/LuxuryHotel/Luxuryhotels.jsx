import React from 'react';
import LuxuryCard from './LuxuryCard';

const luxuryHotels = [
  {
    id: 1,
    title: 'The Serengeti Palace',
    location: 'Arusha',
    description: 'Ultra-luxury suite overlooking the savannah with private infinity pools.',
    price: 450,
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9r7XlMcaNpQ88xVij2PHnrogBMXbDr54lW1DJtnevpk0EYoeyp3IxR2qhsmA1UfEuZ7aXLgmclUS2v4PgZnvzxKqFQanEUPc2VAD0mYc_7LkYf0DtWhgUZ9e5rtZpblGzKfPZWMNofPeVq6EFKhupZ01hvdQxpN4SLG9yFZC_7e1PgL32_5SJ1AqS5EoqKSwX7PsfBhi1jSaivevLAJ8vamNnYG_ch3VM-EMOOaLdJ7fordLO6E1n338SZ3Z1KEi7CIIfhFcm6Hw'
  },
  {
    id: 2,
    title: 'Zanzibar Pearl Resort',
    location: 'Zanzibar',
    description: 'Crystal clear waters and white sands right at your doorstep.',
    price: 580,
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKG_yP2Mmy31JlZIvWp9f9AsuaA30dy7yc2f2y7iQ_JdGirccvdpCwjrZj0Ek30ZefhKinSDw85nQ_VQd6Ws0-gKOfT2_P343qQD3eYJRBY0HPoSMMZBX5s1101wlfNnHBcOnSNulm49uYNjHxeaDCuIeYhoHYh2DORVAvKtqn3ukM-_NgZtAiZWY__0jH0oZBLK42tnIsO5Bd7y15Vxx68pVLnuqXLiZxzyOPwYBf4jJuBheDrBXxJ7D_61BxpRAZ1WwoWsKfEEM'
  },
  {
    id: 3,
    title: 'Mount Meru Manor',
    location: 'Arusha',
    description: 'Breathtaking views of Mt. Meru with classic colonial architecture.',
    price: 320,
    rating: 5,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAktjJuVPQnpmvgnLVXVLQReTc8pycG7TsPgD2zRz4LkX7WIKQFtvA4z5O40Ku1FzSlZI0F0J7ImaO4eglkLMWjHewcze1U7yucr9OOvl4Ca5MbQ1qxQdC5rPH1-DabVh3i1OFiX1IPZ6yxLTCAPT9OLD1hoP3AjUWB2Sn-rh0JFz0DgM2rrP8xVHmyf2yT_5OX0cNJkkvFcMVmcYq9hmzDoIpbC_iNeTsEDsLJD4d_4a8KpJIn_6d6jt_4zRE93VImHjO6B19Btu8'
  }
];

export default function LuxuryHotels() {
  return (
    <section className="py-24 bg-gray-50" id="luxury">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-extrabold mb-2">Luxury Hotels</h2>
          <div className="h-1.5 w-20 bg-sky-400 rounded-full mb-4"></div>
          <p className="text-gray-600">Hand-picked 5-star experiences with unparalleled service.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {luxuryHotels.map((hotel) => (
            <LuxuryCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </section>
  );
}