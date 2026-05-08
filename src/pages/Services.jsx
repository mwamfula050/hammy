import { motion } from "framer-motion";

function Services() {
  const services = [
    {
      title: "Cement Distribution 🚛",
      desc: "Reliable supply and distribution of high-quality cement across Tanzania through our strong logistics network.",
      image:
        "https://images.unsplash.com/photo-1599707254554-027aeb4deacd?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Building Materials Supply 🏗️",
      desc: "We provide trusted building materials for residential, commercial, and infrastructure projects.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Marine & Road Logistics 🚢",
      desc: "Efficient transportation services through road and marine logistics to ensure timely delivery.",
      image:
        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const features = [
    "High Quality Cement",
    "Affordable Prices",
    "Fast Delivery",
    "Reliable Distribution",
    "Road & Marine Transport",
    "Customer Support",
  ];

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto">

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Our Services
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          We are trusted sellers and distributors of high-quality cement and
          building materials across Tanzania. Our company provides reliable
          transportation and logistics services through both road and marine networks.
        </p>
      </motion.div>

      {/* SERVICES GRID */}
      <div className="grid md:grid-cols-3 gap-8">

        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden shadow-xl"
          >

            {/* IMAGE */}
            <div className="h-52 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">

              <h2 className="text-2xl font-semibold mb-4">
                {service.title}
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed">
                {service.desc}
              </p>

            </div>

          </motion.div>
        ))}

      </div>

      {/* FEATURES SECTION */}
      <div className="mt-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center mb-10"
        >
          Why Choose Us
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl mb-3">
                ✅
              </div>

              <h3 className="font-semibold text-lg">
                {feature}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>

      {/* CTA SECTION */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-20 text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10"
      >
        <h2 className="text-3xl font-bold mb-4">
          Need Cement Supply Services?
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
          Contact our sales team today for reliable cement supply,
          affordable prices, and professional transportation services.
        </p>

        <a
          href="https://wa.me/255699892221"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-8 bg-green-600 hover:bg-green-700 transition px-8 py-3 rounded-xl">
            Contact Sales Manager
          </button>
        </a>
      </motion.div>

    </div>
  );
}

export default Services;