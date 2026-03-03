import React from 'react';
import PackageCard from './SafariCard';

const safariPackages = [
  {
    id: 'serengeti',
    badge: 'The Great Migration',
    title: 'Serengeti National Park',
    price: 1850,
    duration: '4 days',
    features: [
      'Game Drives in Central Serengeti',
      'Luxury Tented Camp Stay',
      'All Park Fees Included'
    ],
    isFeatured: true,
    buttonText: 'Book Serengeti'
  },
  {
    id: 'ngorongoro',
    badge: 'World Heritage',
    title: 'Ngorongoro Crater',
    price: 650,
    duration: 'Full Day',
    features: [
      'Crater Floor Game Drive',
      'Picnic Lunch at Hippo Pool',
      'Private 4x4 Vehicle'
    ],
    isFeatured: false,
    buttonText: 'Book Crater Tour'
  },
  {
    id: 'tarangire',
    badge: 'Elephant Empire',
    title: 'Tarangire National Park',
    price: 400,
    duration: 'Day Trip',
    features: [
      'Baobab Tree Landscapes',
      'Large Elephant Herds',
      'Professional Naturalist Guide'
    ],
    isFeatured: false,
    buttonText: 'Book Tarangire'
  },
  {
    id: 'manyara',
    badge: 'Bird\'s Paradise',
    title: 'Lake Manyara',
    price: 380,
    duration: 'Day Trip',
    features: [
      'Tree-Climbing Lions',
      'Flamingo Sightseeing',
      'Groundwater Forest Tour'
    ],
    isFeatured: false,
    buttonText: 'Book Manyara'
  },
  {
    id: 'arusha',
    badge: 'Gateway Safari',
    title: 'Arusha National Park',
    price: 320,
    duration: 'Day Trip',
    features: [
      'Walking Safari Included',
      'Canoeing on Momella Lakes',
      'Mt. Meru Views'
    ],
    isFeatured: false,
    buttonText: 'Book Arusha Park'
  }
];

export default function SafariPackages() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="packages">
      {/* Wildlife Safaris Header */}
      <div className="col-span-full mb-8">
        <h2 className="text-3xl font-bold mb-2">Wildlife Safari Packages</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Explore Tanzania's most iconic national parks and conservation areas.
        </p>
      </div>

      {/* Package Cards Grid */}
      <div className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {safariPackages.map((pkg) => (
          <PackageCard key={pkg.id} {...pkg} />
        ))}
      </div>
    </div>
  );
}