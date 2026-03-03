export default function Zanzibar() {
  return (
    <section
      className="py-24 px-4 bg-white dark:bg-background-dark overflow-hidden"
      id="zanzibar"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images Grid */}
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            <img
              className="rounded-2xl w-full h-64 object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0NcmFYxIs6qAzFZsv6uZQhZJ_7opJtu09xB6ymAUZKfmk12H0-5KIAqmFQblc40pdDofhatAcrLemzdSrLtaLa6fxQdZe6BtbUwEbAxDA1j5-hgfFOScyXGXGsP_qMk0Au2-_vgR-cakExz5WuuyFqtTFiH3j_vUR9k5fhT4nkqxdJ3qd_3llAxhp02jiGevB8_DJwN2XKdaTkZxHJPs-eR91SbPWn2WPFXAZJPeDsp-smsZwGw4kYeRN3KX-3w919btgdacNUbg"
              alt="Aerial view of turquoise Zanzibar beach"
            />
            <img
              className="rounded-2xl w-full h-64 object-cover mt-8"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBls0ItEO2t3zXGrLfvWMtI7qENfRpVIqYY3hBVgCcclUM9PM14nd_DH3QZM4nZRLebpu-N6nDGyz_LGjaY-W2jBzhqk-bYoyKVQU0PDmZgqtf1jID788Ia3BDNojzpG2dGjUr9L5RCkKJ7nvhgBlsDtqEEgYhIr4SKu23V7td-LXifV7t2w9NIP_fN0d340_fFOTnrnOnNqHO2LDNrn3qULdD6U58TTQLFm92SgVk4BjPENfw0f5TmtUweGzoCSaYb56RH-SYN5Wk"
              alt="Stone Town historical building and narrow street"
            />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <span className="text-sky-400 font-bold uppercase tracking-widest text-sm">
              Tropical Escape
            </span>
            <h2 className="text-4xl font-bold mt-4 mb-6">Zanzibar Island Vibes</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
              From the historical charm of Stone Town to the pristine turquoise waters of Nungwi,
              Zanzibar offers the perfect end to any safari adventure.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-bold text-lg mb-2">Stone Town Tours</h4>
                <p className="text-sm text-slate-500">
                  Spice farm visits, historical walks, and sunset dhow cruises.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Beach Bliss</h4>
                <p className="text-sm text-slate-500">
                  Luxury resorts, snorkeling at Mnemba, and kite surfing.
                </p>
              </div>
            </div>
            <button className="border-2 border-sky-400 text-sky-400 px-8 py-4 rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
              Explore Zanzibar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}