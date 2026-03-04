import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useState } from "react";

const navLinks = [
  { label: "Packages", href: "/packages" },
  { label: "Hiking", href: "#hiking" },
  { label: "Zanzibar", href: "#zanzibar" },
  { label: "Accomodation", href: "/accommodation" },
  { label: "Tips", href: "#blog" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo - Using logo.svg from public with sky-400 coloring */}
          <Link to="/" >
          <div className="flex items-center gap-2 group">
            
              <img 
                src="/logo.svg" 
                alt="JamboTours" 
                className="w-10 h-10 logo-sky-400" // This makes the SVG white if it's dark
              />
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                HedescoTours
              </span>
          </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right: Desktop Book Now + Hamburger */}
          <div className="flex items-center gap-3">
            {/* Desktop Book Now button - hidden on mobile */}
            <button className="hidden md:block bg-sky-500 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-sky-600 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Book Now
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/30 transition-colors gap-1.5"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-5 bg-sky-600 dark:bg-sky-400 rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-5 bg-sky-600 dark:bg-sky-400 rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-sky-600 dark:bg-sky-400 rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown with Book Now button */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-t border-slate-200/50 dark:border-slate-800/50`}>
        <div className="flex flex-col px-4 py-4 gap-1">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-semibold py-3 px-4 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-900/30 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
            >
              {label}
            </Link>
          ))}
          
          {/* Mobile Book Now button - appears in dropdown */}
          <button 
            onClick={() => setMenuOpen(false)}
            className="mt-2 bg-sky-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-sky-600 transition-all shadow-md hover:shadow-lg w-full text-center"
          >
            Book Now
          </button>
          <Link to='/login'>
          <button 
            onClick={() => setMenuOpen(false)}
            className="mt-2 border-2 border-sky-400 text-sky-400 px-6 py-3 rounded-xl font-bold text-sm hover:bg-sky-600 transition-all shadow-md hover:shadow-lg w-full text-center"
          >
            Sign In
          </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}