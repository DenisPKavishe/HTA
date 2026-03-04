import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Packages", path: "/packages" },
  { label: "Hiking", path: "/hiking" },
  { label: "Zanzibar", path: "/zanzibar" },
  { label: "Accommodation", path: "/accommodation" },
  { label: "Tips", path: "/blog" },
  { label: "Gallery", path: "/gallery" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Handle smooth scroll for hash links on home page
  const handleHashLinkClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setMenuOpen(false);
    }
  };

  // Check if link is active
  const isActive = (path) => {
    if (path.startsWith('#')) {
      return false; // Hash links don't have active state
    }
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">

          {/* Logo */}
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <div className="flex items-center gap-2 group">
              <img
                src="/logo.svg"
                alt="HedescoTours"
                className="w-10 h-10 logo-sky-400"
              />
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                HedescoTours
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                onClick={(e) => handleHashLinkClick(e, path)}
                className={`text-sm font-semibold transition-colors ${
                  isActive(path)
                    ? 'text-sky-500 dark:text-sky-400'
                    : 'text-slate-700 dark:text-slate-200 hover:text-sky-500 dark:hover:text-sky-400'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right: Desktop Actions + Hamburger */}
          <div className="flex items-center gap-3">
            {/* Desktop Sign In button */}
            <Link to="/login" className="hidden md:block">
              <button className="border-2 border-sky-400 text-sky-400 px-5 py-2 rounded-full font-bold text-sm hover:bg-sky-400 hover:text-white transition-all">
                Sign In
              </button>
            </Link>

            {/* Desktop Book Now button */}
            <Link to="/book-now" className="hidden md:block">
              <button className="bg-sky-500 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-sky-600 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Book Now
              </button>
            </Link>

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

      {/* Mobile Dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "opacity-100" : "max-h-0 opacity-0"} backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-t border-slate-200/50 dark:border-slate-800/50`}>
        <div className="flex flex-col px-4 py-4 gap-1">
          {/* Mobile Navigation Links */}
          {navLinks.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              onClick={(e) => {
                handleHashLinkClick(e, path);
                setMenuOpen(false);
              }}
              className={`text-sm font-semibold py-3 px-4 rounded-xl transition-colors ${
                isActive(path)
                  ? 'bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-900/30 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Mobile Divider */}
          <div className="my-2 border-t border-slate-200 dark:border-slate-700"></div>

          {/* Mobile Sign In button */}
          <Link to="/login" onClick={() => setMenuOpen(false)}>
            <button className="w-full border-2 border-sky-400 text-sky-400 px-3 py-3 rounded-xl font-bold text-sm hover:bg-sky-400 hover:text-white transition-all">
              Sign In
            </button>
          </Link>

          {/* Mobile Book Now button */}
          <Link to="/book-now" onClick={() => setMenuOpen(false)}>
            <button className="w-full mt-2 mb-2 bg-sky-500 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-sky-600 transition-all shadow-md hover:shadow-lg">
              Book Now
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}