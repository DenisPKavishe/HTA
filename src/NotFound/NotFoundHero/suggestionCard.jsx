import React from 'react';
import { Link } from 'react-router-dom';

export default function SuggestionCard({ icon, title, description, link }) {
  return (
    <Link 
      to={link}
      className="group p-6 bg-gray-200 dark:bg-background-dark/50 rounded-2xl border border-sky-50 hover:border-sky-300 transition-all text-left"
    >
      <span className="material-symbols-outlined text-sky-400 mb-4 text-3xl">
        {icon}
      </span>
      <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </Link>
    
  );
}