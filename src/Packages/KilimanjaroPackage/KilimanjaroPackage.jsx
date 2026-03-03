import React from 'react';

const hikingPackages = [
  {
    id: 'machame',
    badge: 'The Whiskey Route',
    title: 'Machame Route (7 Days)',
    description: 'Highly recommended for acclimatization. Scenic and challenging with high success rates.',
    price: 2450,
    features: [
      { icon: 'mountain_flag', text: 'High Success Rate' },
      { icon: 'medical_services', text: 'Daily Health Checks' },
      { icon: 'restaurant', text: 'Nutritious Mountain Meals' },
      { icon: 'camping', text: 'High Quality Camping Gear' }
    ],
    isPrimary: true,
    buttonText: 'Select Machame'
  },
  {
    id: 'marangu',
    badge: 'The Coca-Cola Route',
    title: 'Marangu Route (6 Days)',
    description: 'The only route with hut accommodation. A more direct but steeper ascent path.',
    price: 2100,
    features: [
      { icon: 'home', text: 'A-Frame Hut Stays' },
      { icon: 'groups', text: 'Small Group Sizes' },
      { icon: 'history_edu', text: 'Climbing Certificate' },
      { icon: 'hiking', text: 'Oxygen for Emergencies' }
    ],
    isPrimary: false,
    buttonText: 'Select Marangu'
  }
];

export default function KilimanjaroPackages() {
  return (
    <>
      <div className="col-span-full mb-8 mt-8">
        <h2 className="text-3xl font-bold mb-2">Mount Kilimanjaro Hiking</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Conquer the Roof of Africa with our expert-led climbing expeditions.
        </p>
      </div>

      <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {hikingPackages.map((pkg) => (
          <div key={pkg.id} className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-8 flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <span className="bg-sky-200 text-sky-400 text-[10px] uppercase font-black px-2 py-1 rounded-full tracking-wider">
                {pkg.badge}
              </span>
              <h3 className="text-2xl font-bold mt-2">{pkg.title}</h3>
              <p className="mt-4 text-slate-500 text-sm mb-6">{pkg.description}</p>
              <div className="text-3xl font-black mb-6">
                ${pkg.price.toLocaleString()} <span className="text-sm font-medium text-slate-500">/ person</span>
              </div>
              <button className={`px-8 py-3 font-bold rounded-lg transition-all text-sm ${
                pkg.isPrimary 
                  ? 'bg-sky-400 text-slate-900 hover:shadow-lg' 
                  : 'bg-slate-100 dark:bg-slate-700 hover:bg-sky-200 hover:text-slate-900'
              }`}>
                {pkg.buttonText}
              </button>
            </div>

            <ul className="flex-1 space-y-4">
              {pkg.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-sm font-medium">
                  <span className="material-symbols-outlined text-sky-400">{feature.icon}</span>
                  {feature.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}