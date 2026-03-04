import React from 'react';

export default function DataSecurity() {
  return (
    <article className="bg-sky-400 dark:bg-sky-400 p-8 rounded-2xl border border-sky-400">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-200 flex items-center justify-center text-white">
          <span className="material-symbols-outlined">encrypted</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            HedescoToursAgency employs industry-standard security measures to protect your sensitive information. This includes SSL encryption for data transmission, secure firewall protections, and strict access controls within our organization. We regularly review our security practices to ensure your data remains safe from unauthorized access or disclosure.
          </p>
        </div>
      </div>
    </article>
  );
}