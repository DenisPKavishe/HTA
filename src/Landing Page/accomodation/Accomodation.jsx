import { Link } from "react-router-dom";

const stays = [
  {
    icon: "hotel",
    title: "Luxury Hotels",
    description:
      "Top-rated hotels and wilderness lodges with premium service and amenities.",
    label: "Browse Hotels",
  },
  {
    icon: "home",
    title: "Authentic Airbnbs",
    description:
      "Live like a local in cozy homes and unique stays across Arusha and Zanzibar.",
    label: "Browse Airbnbs",
  },
  {
    icon: "apartment",
    title: "Serviced Apartments",
    description:
      "Perfect for long stays or families who want more space and kitchen facilities.",
    label: "Browse Apartments",
  },
];

export default function Accommodation() {
  return (
    <section
      className="py-24 px-4 bg-sky-50 dark:bg-slate-900"
      id="accommodation"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Find Your Stay</h2>
          <p className="text-slate-500">Curated accommodations for every traveler type.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stays.map(({ icon, title, description, label }) => (
            <div
              key={title}
              className="bg-white dark:bg-background-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800"
            >
              <div className="bg-sky-200 p-4 rounded-full w-fit mb-6">
                    <span className="material-symbols-outlined text-sky-400 text-3xl">{icon}</span>
                </div>
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-slate-500 mb-6">{description}</p>
              <Link to="/accommodation">
              <button className="w-full bg-slate-900 dark:bg-primary text-white dark:text-slate-900 py-3 rounded-xl font-bold">
                {label}
              </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}