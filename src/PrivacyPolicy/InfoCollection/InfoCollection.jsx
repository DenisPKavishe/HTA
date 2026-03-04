import React from 'react';

export default function InformationCollection() {
  const infoItems = [
    { icon: "badge", text: "Full name and contact details" },
    { icon: "travel", text: "Passport info for permits & park entries" },
    { icon: "restaurant", text: "Dietary requirements and health info" },
    { icon: "credit_card", text: "Payment and billing information" }
  ];

  return (
    <article className="group">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-200 dark:bg-sky-400 flex items-center justify-center text-sky-400">
          <span className="material-symbols-outlined">person_add</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">1. Information Collection</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            To provide our world-class safari and travel services, HedescoToursAgency collects several types of information from you when you book or inquire about a tour:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
            {infoItems.map((item, index) => (
              <li key={index} className="flex items-center gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                <span className="material-symbols-outlined text-sky-400">{item.icon}</span>
                <span className="text-sm font-medium">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}