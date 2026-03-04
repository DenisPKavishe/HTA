import React from 'react';

export default function HealthRequirements() {
  const requirements = [
    "Yellow Fever certification (if applicable)",
    "Malaria prophylaxis recommended",
    "Physician clearance for high-altitude treks",
    "Disclosure of chronic medical conditions"
  ];

  return (
    <section>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">4. Health & Medical Requirements</h3>
      <div className="space-y-4 text-slate-600 dark:text-slate-400">
        <p>Safaris and trekking expeditions in Tanzania can be physically demanding. It is the traveler's responsibility to ensure they are fit for the chosen itinerary.</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none pl-0">
          {requirements.map((req, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-green-500 text-sm">check_circle</span>
              {req}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}