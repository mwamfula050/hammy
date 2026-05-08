import { motion } from "framer-motion";
import logo from "../assets/logo.PNG";

function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-black text-white">

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-green-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* GRID OVERLAY */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* TOP LOGO */}
      <div className="absolute top-0 left-0 w-full flex justify-end items-center px-8 py-6 z-20">
        <img
          src={logo}
          alt="Company Logo"
          className="w-20 h-20 rounded-full object-cover border border-white/10 shadow-xl backdrop-blur-md"
        />
      </div>

      {/* HERO CONTENT */}
      <div className="flex items-center justify-center min-h-screen px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center max-w-5xl"
        >

          {/* SMALL BADGE */}
          <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl text-sm text-gray-300">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Trusted Construction Materials Supplier in Tanzania
          </div>

          {/* MAIN TITLE */}
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-tight">
            HAMMY DISTRIBUTER
            <span className="block mt-3 bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              COMPANY LIMITED
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 text-gray-300 text-base md:text-xl leading-relaxed max-w-3xl mx-auto">
            A trusted leader in the supply and distribution of premium construction materials
            across Tanzania and Zanzibar (Unguja & Pemba). We deliver reliable logistics,
            fast shipping, and consistent quality for all construction needs.
          </p>

          {/* FEATURE PILLS */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              "Reliable Logistics",
              "Nationwide Delivery",
              "Bulk Supply",
              "Trusted Partner"
            ].map((item, i) => (
              <span
                key={i}
                className="px-5 py-2 text-sm bg-white/5 border border-white/10 rounded-full backdrop-blur-lg hover:bg-white/10 transition"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA BUTTONS */}
          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <button className="px-10 py-4 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg hover:scale-105 transition">
              Request Quote
            </button>

            <button className="px-10 py-4 rounded-xl font-semibold border border-white/20 hover:bg-white/10 backdrop-blur-md hover:scale-105 transition">
              Our Services
            </button>

          </div>

          {/* STATS */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">

            {[
              { number: "500+", label: "Deliveries" },
              { number: "100+", label: "Clients" },
              { number: "3+", label: "Branches" },
              { number: "24/7", label: "Support" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg"
              >
                <h2 className="text-3xl font-bold text-green-400">
                  {item.number}
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                  {item.label}
                </p>
              </motion.div>
            ))}

          </div>

        </motion.div>
      </div>

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent"></div>

    </div>
  );
}

export default Hero;