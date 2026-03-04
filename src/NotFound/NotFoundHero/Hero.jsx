import React from 'react';
import { Link } from 'react-router-dom';
import SuggestionCard from './suggestionCard';

export default function NotFoundHero() {
  return (
    <div className="max-w-4xl w-full z-10 text-center mt-25">
      {/* 404 Circle with Compass */}
      <div className="relative inline-block mb-8">
        <div className="text-[180px] md:text-[240px] font-black text-slate-200 dark:text-slate-800 leading-none select-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-dashed border-primary/40 flex items-center justify-center p-4">
            <div 
              className="w-full h-full rounded-full bg-cover bg-center shadow-2xl relative"
              style={{
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBdYFfj-ZM2axZWR5RwzHxWgo5NugHWfnbQi0R-bICN935YSXOTdMHhZza0CvJJxnkEPxltXu4rRpAhSbqHK672cU2zEd5UnNGRzIRboD7dejtjZxUa_kb_mNJ0hMfyDvjljQhEjVWF_sFB6nMsHgPISHZE1xeGx6L5YDN-EmpP1BGtLIToIRvhfWROB-e7pCEz7bD8_VeX6Bgz7cZRFEmI7TaVUtP2olW16MD-iApzD3bOC5HTdfKd1nsh040qYYrWxelAzo7n0oQ')"
              }}
            >
              <div className="absolute inset-0 rounded-full ring-8 ring-white/50 dark:ring-background-dark/50"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Error Message */}
      <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">
        Oops! Looks like you've wandered off the trail.
      </h1>
      <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
        Even the best explorers get lost sometimes. The Serengeti is vast, and technology can be tricky. Let's get you back to the base camp.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 p-2">
        <Link 
          to="/" 
          className="w-full sm:w-auto px-8 py-4 bg-sky-400 text-white rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-primary/30 flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">home</span>
          Back to Home
        </Link>
        <Link 
          to="/packages" 
          className="w-full sm:w-auto px-8 py-4 border-2 border-primary/20 hover:border-sky-200 text-sky-400 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">map</span>
          View Packages
        </Link>
      </div>

      {/* Suggested Destinations */}
      <div className="mt-20 mb-6 p-2 grid grid-cols-1 md:grid-cols-3 gap-6">
        <SuggestionCard 
          icon="landscape"
          title="Popular Safaris"
          description="Join our most-loved tours across the Serengeti and Ngorongoro."
          link="/packages"
        />
        <SuggestionCard 
          icon="home" 
          title="Luxury Accommodations"
          description="Experience hand-picked luxury hotels and authentic Airbnbs across Tanzania." 
          link="/accommodation" 
        />
        <SuggestionCard 
          icon="support_agent"
          title="Contact Us"
          description="Need help finding your way? Our team is standing by."
          link="/contact"
        />
      </div>
    </div>
  );
}