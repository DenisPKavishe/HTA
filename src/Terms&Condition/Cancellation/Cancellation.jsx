import React from 'react';

export default function CancellationPolicy() {
  return (
    <section className="bg-sky-200 dark:bg-sky-200 p-6 rounded-lg border-l-4 border-sky-400">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">2. Cancellation Policy</h3>
      <p className="mb-4 text-slate-600 dark:text-slate-400">We understand that plans can change. Our cancellation fees are calculated based on the date we receive written notification:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
          <span className="text-sky-400 font-bold block mb-1">90+ Days Notice</span>
          <span className="text-slate-900 dark:text-white text-lg font-semibold">100% Refund</span>
          <p className="text-xs text-slate-500 mt-1">(Minus administrative fee of $150 per person)</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
          <span className="text-sky-400 font-bold block mb-1">60-89 Days Notice</span>
          <span className="text-slate-900 dark:text-white text-lg font-semibold">75% Refund</span>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
          <span className="text-sky-400 font-bold block mb-1">30-59 Days Notice</span>
          <span className="text-slate-900 dark:text-white text-lg font-semibold">50% Refund</span>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm">
          <span className="text-sky-400 font-bold block mb-1">Less than 30 Days</span>
          <span className="text-slate-900 dark:text-white text-lg font-semibold text-red-500">No Refund</span>
        </div>
      </div>
    </section>
  );
}