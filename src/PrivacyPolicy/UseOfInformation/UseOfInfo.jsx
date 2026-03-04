import React from 'react';

export default function UseOfInformation() {
  const uses = [
    {
      title: "Booking Fulfillment",
      description: "Processing your reservations, managing park permits, and coordinating logistics for your safari or beach stay."
    },
    {
      title: "Communication",
      description: "Sending itinerary updates, booking confirmations, and important travel advisories before your trip."
    },
    {
      title: "Service Improvement",
      description: "Analyzing feedback and website usage to enhance our tour offerings and digital experience."
    }
  ];

  return (
    <article>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-200 dark:bg-sky-400 flex items-center justify-center text-sky-400">
          <span className="material-symbols-outlined">settings_suggest</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">2. Use of Information</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            We use the information we collect for the following purposes:
          </p>
          <div className="mt-6 space-y-4">
            {uses.map((use, index) => (
              <div key={index} className="p-5 rounded-xl border-l-4 border-sky-400 bg-slate-50 dark:bg-slate-800/50">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{use.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{use.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}