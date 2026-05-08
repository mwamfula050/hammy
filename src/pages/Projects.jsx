import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Road Construction Supply",
      location: "Tanga, Tanzania",
      desc: "Supply and distribution of cement and construction materials for major road infrastructure projects.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Modern House Construction",
      location: "Zanzibar, Tanzania",
      desc: "Reliable supply of high-quality cement and building materials for residential and commercial house construction.",
      image:
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Commercial Building Projects",
      location: "Pemba, Tanzania",
      desc: "Supporting large commercial and infrastructure projects with efficient logistics and timely material distribution.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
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
          Our Projects
        </h1>

        <p className="text-gray-300 max-w-3xl mx-auto text-lg">
          We have successfully supported multiple construction and infrastructure
          projects through reliable supply and distribution of cement and building materials.
        </p>
      </motion.div>

      {/* PROJECTS GRID */}
      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-lg"
          >

            {/* IMAGE */}
            <div className="h-52 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">

              <div className="text-blue-400 mb-2">
                📍 {project.location}
              </div>

              <h2 className="text-2xl font-semibold mb-3">
                {project.title}
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed">
                {project.desc}
              </p>

            </div>
          </motion.div>
        ))}

      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

        {[
          { number: "100+", label: "Projects Completed" },
          { number: "500+", label: "Material Deliveries" },
          { number: "3+", label: "Branch Locations" },
          { number: "24/7", label: "Logistics Support" },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 text-center"
          >
            <h2 className="text-3xl font-bold text-blue-400 mb-2">
              {item.number}
            </h2>

            <p className="text-gray-300 text-sm">
              {item.label}
            </p>
          </motion.div>
        ))}

      </div>

      {/* CTA SECTION */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-20 text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-10"
      >
        <h2 className="text-3xl font-bold mb-4">
          Building Strong Partnerships
        </h2>

        <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
          We continue to support construction companies, contractors,
          and infrastructure developers through reliable transportation
          and distribution services across Tanzania.
        </p>

        <a
          href="https://wa.me/255699892221"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-8 bg-green-600 hover:bg-green-700 transition px-8 py-3 rounded-xl">
            Request Project Supply
          </button>
        </a>
      </motion.div>

    </div>
  );
}

export default Projects;