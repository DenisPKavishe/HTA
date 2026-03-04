import React from 'react';

export default function DataSharing() {
  const partners = [
    "Hotel Partners",
    "Aviation Companies",
    "Park Authorities",
    "Safari Guides",
    "Payment Processors"
  ];

  return (
    <article>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-200 dark:bg-sky-400 flex items-center justify-center text-sky-400">
          <span className="material-symbols-outlined">handshake</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">3. Data Sharing</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            We do not sell your personal data. However, to fulfill your travel arrangements, we share necessary details with trusted third-party partners:
          </p>
          <div className="flex flex-wrap gap-3">
            {partners.map((partner, index) => (
              <span key={index} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}