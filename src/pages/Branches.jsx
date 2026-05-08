import { motion } from "framer-motion";
import MapSection from "../components/MapSection";

export default function Locations() {
  const locations = [
    {
      city: "Tanga Branch",
      country: "Tanzania",
    },
    {
      city: "Zanzibar Branch",
      country: "Tanzania",
    },
    {
      city: "Pemba Branch",
      country: "Tanzania",
    },
  ];

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto">

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold mb-6">
          Our Branch Locations
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto text-lg">
          Our company operates across multiple strategic locations to ensure
          efficient supply and distribution of cement and building materials
          throughout Tanzania.
        </p>
      </motion.div>

      {/* LOCATION CARDS */}
      <div className="grid md:grid-cols-3 gap-8">

        {locations.map((loc, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-lg"
          >
            {/* ICON */}
            <div className="text-4xl mb-4 text-center">
              📍
            </div>

            {/* TITLE */}
            <h2 className="text-2xl font-semibold text-center mb-2">
              {loc.city}
            </h2>

            {/* COUNTRY */}
            <p className="text-blue-400 text-center mb-6">
              {loc.country}
            </p>

            {/* SERVICES */}
            <div className="text-center">
              <h3 className="font-semibold mb-3">
                Services Available
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                We are seller and distributor of cement with good quality
                and friendly price.
              </p>
            </div>
          </motion.div>
        ))}

      </div>

      {/* MAP SECTION */}
      <div className="mt-20">
        <MapSection />
      </div>

      {/* EXTRA INFO */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-20 text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10"
      >
        <h2 className="text-3xl font-bold mb-4">
          Reliable Cement Distribution Across Tanzania
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
          We provide reliable transportation and distribution services for
          cement and other building materials through our branches located
          in strategic regions across Tanzania.
        </p>

        {/* WHATSAPP BUTTON */}
        <a
          href="https://wa.me/255699892221"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-8 bg-green-600 hover:bg-green-700 transition px-8 py-3 rounded-xl">
            Contact Our Sales Manager
          </button>
        </a>
      </motion.div>

    </div>
  );
}