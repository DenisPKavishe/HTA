import React from 'react';

export default function PasswordRequirements({ requirements }) {
  const requirementsList = [
    { key: 'length', text: 'At least 8 characters long' },
    { key: 'uppercase', text: 'Contains an uppercase letter' },
    { key: 'numberOrSymbol', text: 'Contains a number or symbol' }
  ];

  return (
    <div className="p-4 bg-gray-200 dark:bg-sky-400 rounded-lg border border-sky-400">
      <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-3">
        Password Requirements
      </h4>
      <ul className="space-y-2">
        {requirementsList.map((req) => (
          <li key={req.key} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className={`material-symbols-outlined text-[16px] ${
              requirements[req.key] ? 'text-green-500' : 'text-slate-300 dark:text-slate-600'
            }`}>
              {requirements[req.key] ? 'check_circle' : 'radio_button_unchecked'}
            </span>
            <span>{req.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}