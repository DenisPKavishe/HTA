import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsHero() {
  return (
    <div className="relative h-[400px] w-full flex items-center justify-center overflow-hidden " id='hero'>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDntKOkuqUPijTPedn1O5nFyEysWsubIcDm0ZaF964RxJBl2JnCNZg0CrSxpOXbB075XTGEzRWRnklYQtrAm9d0uTfrLUu44ADCnwsXUHDFYFg3tM6U4B9t7X50qyg6mNHNyUIG1DgW9ks7d-1vG5UhZR9huwAsQTGqOFUaPObmMU2vdF31y-UtjN2PIZC723E53Gt_eAd5ktk3QVVI-Ajp0ITRXTNaEzSIXUbuG-FYOv8nXlScUvNIaOhGFGKwjKUTyKjf00qJaF8')"
        }}
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
      
      <div className="relative mt-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Terms & Conditions</h1>
        <nav className="flex justify-center items-center gap-2 text-slate-200 text-sm">
          <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-sky-400 font-medium">Terms & Conditions</span>
        </nav>
      </div>
    </div>
  );
}