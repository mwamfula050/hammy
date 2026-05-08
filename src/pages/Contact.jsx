import { motion } from "framer-motion";

function Contact() {

  const contactInfo = [
    {
      icon: "📍",
      title: "Office Locations",
      value: "Tanga, Zanzibar & Pemba - Tanzania",
    },
    {
      icon: "📞",
      title: "Phone Number",
      value: "+255 699 892 221",
    },
    {
      icon: "🚛",
      title: "Main Business",
      value: "Seller & Distributor of High-Quality Cement",
    },
    {
      icon: "🚢",
      title: "Transportation",
      value: "Road & Marine Transportation Services",
    },
  ];

  const stats = [
    { number: "500+", label: "Successful Deliveries" },
    { number: "100+", label: "Construction Clients" },
    { number: "3+", label: "Branch Locations" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto overflow-hidden">

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-24"
      >

        {/* BADGE */}
        <div className="inline-block px-5 py-2 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 mb-6 shadow-lg">
          Tanzania Trusted Cement Supplier
        </div>

        {/* TITLE */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Contact Our
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
            {" "}Sales Team
          </span>
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-300 max-w-4xl mx-auto text-lg leading-relaxed">
          We are trusted sellers and distributors of high-quality cement
          across Tanzania using reliable road and marine transportation
          services for construction projects of all sizes.
        </p>

        {/* ACTION BUTTONS */}
        <div className="flex justify-center gap-5 flex-wrap mt-10">

          <a
            href="https://wa.me/255699892221?text=Hello%20I%20need%20cement%20supply%20services"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition duration-300 px-8 py-4 rounded-2xl font-semibold shadow-2xl">
              WhatsApp Sales Team
            </button>
          </a>

          <a href="tel:+255699892221">
            <button className="border border-white/20 hover:bg-white/10 hover:scale-105 transition duration-300 px-8 py-4 rounded-2xl font-semibold">
              Call Now
            </button>
          </a>

        </div>

      </motion.div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">

        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-center shadow-xl"
          >

            <h2 className="text-4xl font-bold text-blue-400 mb-3">
              {item.number}
            </h2>

            <p className="text-gray-300">
              {item.label}
            </p>

          </motion.div>
        ))}

      </div>

      {/* MAIN SECTION */}
      <div className="grid lg:grid-cols-2 gap-10 items-start">

        {/* LEFT SIDE */}
        <div className="space-y-8">

          {/* COMPANY INFO */}
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-7 shadow-xl"
            >

              <div className="flex items-center gap-5">

                <div className="text-5xl">
                  {item.icon}
                </div>

                <div>
                  <h2 className="text-2xl font-semibold mb-2">
                    {item.title}
                  </h2>

                  <p className="text-gray-300">
                    {item.value}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

          {/* PROFESSIONAL DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-400/20 rounded-3xl p-8 shadow-xl"
          >

            <h2 className="text-3xl font-bold mb-4">
              Professional Cement Distribution
            </h2>

            <p className="text-gray-300 leading-relaxed">
              We specialize in supplying and distributing high-quality cement
              through efficient road and marine transportation systems.
              Our company focuses on reliability, fast delivery,
              affordable pricing, and excellent customer support
              for construction projects across Tanzania.
            </p>

          </motion.div>

        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[30px] p-10 shadow-2xl relative overflow-hidden"
        >

          {/* GLOW EFFECT */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/20 rounded-full blur-3xl"></div>

          {/* TOP */}
          <div className="text-center mb-10 relative z-10">

            <div className="text-8xl mb-6 animate-bounce">
              💬
            </div>

            <h2 className="text-4xl font-bold mb-4">
              Fast Customer Support
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Contact our sales manager instantly through WhatsApp
              for quotations, cement orders, transportation arrangements,
              and delivery support.
            </p>

          </div>

          {/* SERVICES AVAILABLE */}
          <div className="mb-10 relative z-10">

            <h3 className="text-2xl font-semibold mb-5">
              Services Available
            </h3>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 leading-relaxed text-gray-300">
              ✅ We are sellers and distributors of high-quality cement
              using reliable road and marine transportation services
              across Tanzania with affordable prices and fast delivery.
            </div>

          </div>

          {/* DELIVERY FEATURES */}
          <div className="grid grid-cols-2 gap-4 mb-10 relative z-10">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-blue-600/20 transition">
              <div className="text-4xl mb-3">🚚</div>
              <p className="text-sm text-gray-300">
                Fast Delivery
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-blue-600/20 transition">
              <div className="text-4xl mb-3">🏗️</div>
              <p className="text-sm text-gray-300">
                Construction Supply
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-blue-600/20 transition">
              <div className="text-4xl mb-3">⚓</div>
              <p className="text-sm text-gray-300">
                Marine Transport
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-blue-600/20 transition">
              <div className="text-4xl mb-3">📦</div>
              <p className="text-sm text-gray-300">
                Bulk Distribution
              </p>
            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="space-y-4 relative z-10">

            <a
              href="https://wa.me/255699892221?text=Hello%20I%20need%20cement%20supply%20services"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="w-full bg-green-600 hover:bg-green-700 hover:scale-[1.02] transition duration-300 py-4 rounded-2xl text-lg font-semibold shadow-xl">
                Open WhatsApp
              </button>
            </a>

            <a href="tel:+255699892221">
              <button className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] transition duration-300 py-4 rounded-2xl text-lg font-semibold shadow-xl">
                Call Sales Manager
              </button>
            </a>

          </div>

        </motion.div>

      </div>

      {/* WORKING HOURS */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-24 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[30px] p-12 text-center shadow-2xl"
      >

        <h2 className="text-4xl font-bold mb-10">
          Business Working Hours
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">
              🗓️
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Monday - Friday
            </h3>

            <p className="text-gray-300">
              8:00 AM - 6:00 PM
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">
              ⏰
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Saturday
            </h3>

            <p className="text-gray-300">
              8:00 AM - 2:00 PM
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <div className="text-5xl mb-4">
              🌙
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              Sunday
            </h3>

            <p className="text-gray-300">
              Closed
            </p>
          </div>

        </div>

      </motion.div>

      {/* FINAL CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-24 mb-20 text-center"
      >

        <h2 className="text-5xl font-bold mb-6 leading-tight">
          Reliable Cement Supply
          <br />
          Across Tanzania
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
          We are committed to delivering high-quality cement,
          professional transportation services,
          and reliable logistics support for all construction projects.
        </p>

        <a
          href="https://wa.me/255699892221"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-10 bg-gradient-to-r from-green-500 to-green-700 hover:scale-105 transition duration-300 px-12 py-5 rounded-3xl font-bold text-lg shadow-2xl">
            Contact Sales Team
          </button>
        </a>

      </motion.div>

    </div>
  );
}

export default Contact;