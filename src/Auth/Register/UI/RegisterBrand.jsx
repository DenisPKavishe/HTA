import { Link } from "react-router-dom";

export default function RegisterBrand() {
  return (
    <div className="hidden lg:flex flex-col justify-between p-12 bg-sky-200 relative overflow-hidden">
      <div className="relative z-10">
        {/* Logo */}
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

        {/* Headline */}
        <h1 className="text-4xl font-extrabold leading-tight mb-6">Start your dream adventure today.</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          Join thousands of travelers exploring the hidden gems of Africa and beyond with HedescoToursAgency.
        </p>

        {/* Feature List */}
        <ul className="space-y-4">
          <li className="flex items-center gap-3">
            <span className="material-symbols-outlined text-sky-400">verified_user</span>
            <span className="font-medium">Verified local guides</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="material-symbols-outlined text-sky-400">calendar_month</span>
            <span className="font-medium">Flexible booking & cancellation</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="material-symbols-outlined text-sky-400">support_agent</span>
            <span className="font-medium">24/7 dedicated support</span>
          </li>
        </ul>
      </div>

      {/* Abstract decorative element */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sky-400 rounded-full blur-3xl"></div>
    </div>
  );
}