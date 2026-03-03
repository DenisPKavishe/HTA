import React from 'react';

export default function ZanzibarPackages() {
  return (
    <>
      <div className="col-span-full mb-8 mt-8">
        <h2 className="text-3xl font-bold mb-2">Zanzibar Packages</h2>
        <p className="text-slate-500 dark:text-slate-400">
          Relax on white sands and immerse yourself in Swahili culture.
        </p>
      </div>

      <div className="col-span-full">
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden flex flex-col lg:flex-row shadow-sm">
          <div className="lg:w-1/3 h-64 lg:h-auto">
            <img 
              alt="Stone Town Architecture" 
              className="w-full h-full object-cover" 
              src="https://plus.unsplash.com/premium_photo-1733342467386-f29c75b32687?q=80&w=1182&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            />
          </div>
          
          <div className="p-8 lg:p-12 flex-1 flex flex-col justify-center">
            <span className="bg-sky-200 text-sky-400 text-[10px] uppercase font-black px-2 py-1 rounded-full tracking-wider w-fit">
              Culture & Coast
            </span>
            <h3 className="text-3xl font-bold mt-4 mb-2">Stone Town & Beach Exploration</h3>
            <p className="text-slate-500 mb-8 max-w-2xl">
              A perfect 5-day blend of historical Stone Town guided tours, spice farm visits, and 3 nights of luxury beachfront relaxation in Nungwi.
            </p>
            
            <div className="flex flex-wrap gap-8 mb-8">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase font-bold">Duration</span>
                <span className="font-bold">5 Days / 4 Nights</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase font-bold">Pricing</span>
                <span className="font-bold">$890 per person</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 uppercase font-bold">Inclusions</span>
                <span className="font-bold">All Transfers & Tours</span>
              </div>
            </div>
            
            <button className="w-fit px-10 py-4 bg-sky-400 text-slate-900 font-bold rounded-xl hover:shadow-lg transition-all">
              Book Zanzibar Experience
            </button>
          </div>
        </div>
      </div>
    </>
  );
}