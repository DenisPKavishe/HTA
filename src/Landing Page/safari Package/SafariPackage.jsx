import { Link } from 'react-router-dom';
const safaris = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4tJsekeTuaJzFmvo1F1Ia0D3QfiXYsa_-j_YrexGtTgdK3wjrXjS6KJvrMEWJSJTrNIUmVZwvlPzfo4MXvjplk-0Iz2I4n7jxJy47VWbVK_gfo-YFtj2d8jtqzHtk2COKzMPmklqfjKfuZJiNV5yj3PYbExZPetqik4Sd4KjRBbirE1ifnhafnwRX52r6oqgkNN1woVApeclA0Q12lmWjaXf67pQdV5SDoq_tZ3Z7IRSNVwoCo9-sAhuTWrzgPScxPeGTweU-VQ",
    alt: "Male lion resting in the grass of Serengeti",
    badge: "POPULAR",
    title: "Serengeti Express",
    subtitle: "3 Days • All Inclusive",
    price: "$850",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDFeWQdm8pPdCEhvgXMzBoNr5rkz8ytF5FdOH4js4aXKtCbhsxanN-LDG8prcABNrbu00SLHJR90dqfP52-aonsY7q7FJCMTLSHdd6V7un-zkNC6vFK-gI4LMIooB1-1RNvxkeqOapyUouNggxH8DS8nJ72GsRDE85hb54fw0uOg1mDqZ4qpbePbLMmI1WDzccXO19BNibuBBigBRb3vZ5B89i0Ni7X4Ja2mH3AbBUtk2srdHk3kdW1TGqunvneFClbaTeP1WsSGgg",
    alt: "Ngorongoro crater landscape with wildlife",
    title: "Ngorongoro Crater",
    subtitle: "1 Day • Picnic Lunch",
    price: "$450",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCAT9OwC2ooLAkcy4mYg5eFAWCsDluAoXAQ74WG06JUg6gFfOHBRlT1723RjQGtCWwTDiXcjtdPpi894BFIFQpZygSiriHZCCngk_oKRrrDWXXHKLixUai2x2BY_ZuxZJRPDirXIazaguhrDXQpZhRZC6c_jxDYj2eOTdulwy8gU0P0tSI28YH70P9AWBhDC9Su4Xb7_BcEA6cQsnO7WJHxv-peXNXKrQCeJHqPt6RRhnIcCu3GwjUXtsFR51vfTQnM1tU6DMAB8co",
    alt: "Elephant herd in Tarangire park",
    title: "Tarangire Wild",
    subtitle: "2 Days • Lodge Stay",
    price: "$300",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB88-RSpWB12W1656KZIqSpZuHt-ZnnO6AAWGmFGNftAF9MNOtv_U7WPY6i9e-GPGsUdXKzgmNnR5Olymb6N2ZzrW9wlZLVZ5kQM8pwS6CDA6hdUQ3j5bXnOQGnmGawH229euZ3iHLaHuSh9JtZak2TbvWKN-1y9OBUKrravVdpanAn8jBHXiugypvuf3tv3r8X3S_fNZPf49IqjgqV4ZYQSTrNNLH9Gt-i_EsF7AeskXIMtFcbzEszoIxYUDVQAMrGhO8DkXHGCII",
    alt: "Flamingos at Lake Manyara",
    title: "Lake Manyara",
    subtitle: "1 Day • Bird Watching",
    price: "$250",
  },
];

function SafariCard({ image, alt, badge, title, subtitle, price }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm group">
      <div className="relative h-48">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={image}
          alt={alt}
        />
        {badge && (
          <div className="absolute top-4 right-4 bg-sky-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
            {badge}
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate-500 text-sm mb-4">{subtitle}</p>
        <div className="flex items-center justify-between mt-6">
          <div>
            <span className="text-xs text-slate-400 block uppercase font-bold">From</span>
            <span className="text-2xl font-black text-sky-400">{price}</span>
          </div>
          <button className="bg-slate-100 dark:bg-slate-800 p-2.5 rounded-lg hover:bg-primary transition-colors">
            <span className="material-symbols-outlined">calendar_add_on</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SafariPackages() {
  return (
    <section className="py-24 px-4 bg-sky-50 dark:bg-background-dark" id="safari">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-sky-400 font-bold uppercase tracking-widest text-sm">
              Wild Adventures
            </span>
            <h2 className="text-4xl font-bold mt-2">Safari Packages</h2>
          </div>
          <Link
            to="/packages"
            className="text-sky-400 font-bold flex items-center gap-1 hover:underline"
          >
            View all safaris{" "}
            <span className="material-symbols-outlined">chevron_right</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {safaris.map((safari) => (
            <SafariCard key={safari.title} {...safari} />
          ))}
        </div>
      </div>
    </section>
  );
}