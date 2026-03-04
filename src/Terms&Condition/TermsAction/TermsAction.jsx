import React from 'react';

export default function TermsActions() {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(document.getElementById('terms-content')?.innerText || ''));
    element.setAttribute('download', 'jambotours-terms.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="mt-12 text-center text-slate-500 text-sm">
      <p>Last updated: October 24, 2023</p>
      <div className="mt-4 flex justify-center gap-4">
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 hover:text-sky-400 transition-colors"
        >
          <span className="material-symbols-outlined text-sm">print</span> 
          Print Terms
        </button>
        <button 
          onClick={handleDownload}
          className="flex items-center gap-2 hover:text-sky-400 transition-colors"
        >
          <span className="material-symbols-outlined text-sm">download</span> 
          Download PDF
        </button>
      </div>
    </div>
  );
}