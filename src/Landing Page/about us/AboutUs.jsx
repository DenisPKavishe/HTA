// const features = [
//   {
//     icon: "payments",
//     title: "Budget Friendly",
//     description:
//       "Tailored packages that fit your financial needs without compromising on the quality of your Tanzanian experience.",
//   },
//   {
//     icon: "local_taxi",
//     title: "Free Transfers",
//     description:
//       "Enjoy complimentary arrival and departure airport transport for all our multi-day tour guests in Arusha and Zanzibar.",
//   },
//   {
//     icon: "restaurant",
//     title: "Local Flavors",
//     description:
//       "Explore authentic Tanzanian cuisine with our guided food tours and local dining experiences included in every package.",
//   },
// ];

// export default function AboutUs() {
//   return (
//     <section className="py-24 px-4 bg-white dark:bg-slate-900">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Travel With Us?</h2>
//           <div className="h-1.5 w-20 bg-primary mx-auto rounded-full" />
//         </div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {features.map(({ icon, title, description }) => (
//             <div
//               key={title}
//               className="p-8 rounded-2xl bg-background-light dark:bg-background-dark border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow"
//             >
//               <div className="bg-primary/20 p-4 rounded-xl w-fit mb-6">
//                 <span className="material-symbols-outlined text-primary text-4xl">{icon}</span>
//               </div>
//               <h3 className="text-xl font-bold mb-3">{title}</h3>
//               <p className="text-slate-600 dark:text-slate-400">{description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import React from 'react';

const AboutUs = () => {
  return (
    <section className="py-24 px-4 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Travel With Us?</h2>
          <div className="h-1.5 w-20 bg-sky-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-2xl bg-gray-200 dark:bg-background-dark border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow">
            <div className="bg-sky-200 p-4 rounded-xl w-fit mb-6">
              <span className="material-symbols-outlined text-sky-400 text-4xl">payments</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Budget Friendly</h3>
            <p className="text-slate-600 dark:text-slate-400">Tailored packages that fit your financial needs without compromising on the quality of your Tanzanian experience.</p>
          </div>
          <div className="p-8 rounded-2xl bg-gray-200 dark:bg-background-dark border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow">
            <div className="bg-sky-200 p-4 rounded-xl w-fit mb-6">
              <span className="material-symbols-outlined text-sky-400 text-4xl">local_taxi</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Free Transfers</h3>
            <p className="text-slate-600 dark:text-slate-400">Enjoy complimentary arrival and departure airport transport for all our multi-day tour guests in Arusha and Zanzibar.</p>
          </div>
          <div className="p-8 rounded-2xl bg-gray-200 dark:bg-background-dark border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow">
            <div className="bg-sky-200 p-4 rounded-xl w-fit mb-6">
              <span className="material-symbols-outlined text-sky-400 text-4xl">restaurant</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Local Flavors</h3>
            <p className="text-slate-600 dark:text-slate-400">Explore authentic Tanzanian cuisine with our guided food tours and local dining experiences included in every package.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;