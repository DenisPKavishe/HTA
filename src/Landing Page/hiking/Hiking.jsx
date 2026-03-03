const highlights = [
  "Lemosho & Machame Specialist Routes",
  "Oxygen & Safety Gear Included",
  "Experienced Local Lead Guides",
];

export default function Hiking() {
  return (
    <section className="py-24 px-4 bg-slate-900 text-white" id="hiking">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Text */}
        <div className="lg:w-1/2">
          <span className="text-sky-400 font-bold uppercase tracking-widest text-sm">
            Peak Performance
          </span>
          <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">
            Conquer The Roof <br /> of Africa
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            Mount Kilimanjaro is the highest peak in Africa. Our professional guides ensure safety,
            comfort, and a high summit success rate through curated routes.
          </p>

          <div className="space-y-4 mb-10">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-4">
                <div className="bg-sky-800 p-2 rounded-lg">
                  <span className="material-symbols-outlined text-sky-500">done_all</span>
                </div>
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>

          <button className="bg-sky-500 text-slate-900 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform">
            Start Trekking Today
          </button>
        </div>

        {/* Image */}
        <div className="lg:w-1/2 relative">
          <div className="aspect-square rounded-3xl overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCofxDQrsVGhKGMbM1Rq1R6ZIrIEn_tQKb6U2FwQ2iG94XN7rwliWW-f3uZ0hsGP202V1DULvyBePY9L2Kp98xdmwfoVqMUmoOJZLxtBbBiGQ3Zed3zNbNX97RGjNukAo4TFIZBIy7e2oDX2ayp9htKG9HxR74rUnhtQgOFNANUUdJbBtZFTmu1WCWdz4oUZddyAFIodwvP_qsPZjhNvjM-uxG-u-I_4HvomA5Wn4ePP32WWcEFVhTsS3xx6oEgHIhJdaDrULxkTWc"
              alt="Mount Kilimanjaro snowy peak above the clouds"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-white text-slate-900 p-6 rounded-2xl shadow-2xl hidden md:block">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-black text-sky-400">98%</span>
              <p className="text-sm font-bold leading-tight">
                Summit
                <br />
                Success Rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}