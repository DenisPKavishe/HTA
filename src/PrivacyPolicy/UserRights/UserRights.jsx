import React from 'react';

export default function UserRights() {
  return (
    <article>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-200 dark:bg-sky-400 flex items-center justify-center text-sky-400">
          <span className="material-symbols-outlined">policy</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">5. User Rights</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            You have the right to manage your personal information held by HedescoToursAgency. This includes:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-3xl text-sky-400 mb-3">folder_shared</span>
              <h4 className="font-bold mb-1">Access & Portability</h4>
              <p className="text-xs text-slate-500">Request a copy of your stored data.</p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-3xl text-sky-400 mb-3">delete_forever</span>
              <h4 className="font-bold mb-1">Right to Deletion</h4>
              <p className="text-xs text-slate-500">Request the removal of your personal information.</p>
            </div>
          </div>
          <p className="mt-8 text-sm italic text-slate-500">
            To exercise any of these rights, please contact our Data Protection Officer at <strong className="text-primary">zooperk2g@gmail.com</strong>.
          </p>
        </div>
      </div>
    </article>
  );
}