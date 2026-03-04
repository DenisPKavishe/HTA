import React from 'react';
import ApartmentCard from './AppartmentCard';

const apartments = [
  {
    id: 1,
    title: 'Arusha Heights Executive',
    features: ['Full Kitchen', '2 Bedrooms'],
    description: 'Contemporary urban living with high-speed internet and daily housekeeping services.',
    price: 150,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMXpFuBLV-g4LoHYEvbL5DBbk1dRSVGyMcfZQjNk2pyQ1C5In_lbjyNiqp6AJzbyaYh4Gwh-XOd0UjVEDhsLFq2hS1taYKKd7-nm6OlzrPcx-1QypQu_KpgeN0cgWmaxlzXh0wgin3n0Wl5JpcUIwJCp8GxjM2Nhkpo2Au9Qoer2u1-NSzpHyU-6xD7gPKnj03Z19aY4NrYedmX2KDyR5kwpnAPSOx9tZAgfRXTTReJG3X5fC8GCrnLUnThUqXQID4Gyr9UFTyvU0'
  },
  {
    id: 2,
    title: 'Ocean Breeze Suites',
    features: ['Balcony', '3 Bedrooms'],
    description: 'Spacious waterfront apartments ideal for families and larger safari groups.',
    price: 220,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHbbG-Ad0fZCwJz6ei631ief5NU1S31Ztfs8WMC-wapk3d8vJxnPn9Cjrs6nslZ1qb_Vamz77B5PheUfHi2EPOY-qWe7TInwm_xSPynKjbfhIPsi-w0hdTUoZ5ebP6_ME-GTVlaosjvleniKWoClCxcGWaPxLai5lAFSe7cpBMBtJ6tsdcNZcg3fKUYMhnT1F5G6wuGfaaxNM1FlIVaiyOifh8XDcO52zvyrpCCU7y0vSDLOohAAYMgKHHqVVOQ69-OVpic_MhKys'
  },
  {
    id: 3,
    title: 'The Central Business Flat',
    features: ['Gym Access', 'Studio'],
    description: 'Sleek, minimal studio apartments in the Arusha CBD area for business travelers.',
    price: 95,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9aTsh9yVsfccK1oegodB8jB1TIkpo7imijybMacGFY-PT64a_jYvZ7NofHzEHEYO_6J9Khf-mg5zUUYTrXKqgIBivI-eLuDX1xtXE4ROOnI4mlryRTq16FM8r0j7uD96Zn4QC4IAj6wPcFbmyAg7L8_z4ZvSS709rHL6pnrKnNFV9ffj7jITLi3AyoE_aPRAldwdf9pBet3vge4_meed_C-8-s7YQkHs5nQTTtioaCqb8daXso1UBlTxE-KOXtIu4BvAEEOrGgCU'
  }
];

export default function ServicedApartments() {
  return (
    <section className="py-24 bg-gray-50" id="apartments">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-extrabold mb-2">Serviced Apartments</h2>
          <div className="h-1.5 w-20 bg-sky-400 rounded-full mb-4"></div>
          <p className="text-gray-600">Modern comfort with kitchen facilities, perfect for long stays or groups.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {apartments.map((apt) => (
            <ApartmentCard key={apt.id} apartment={apt} />
          ))}
        </div>
      </div>
    </section>
  );
}