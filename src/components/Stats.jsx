import { motion } from "framer-motion";

function Stats() {
  const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Deliveries" },
    { value: "100+", label: "Clients" },
    { value: "2+", label: "Branches" }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 text-center max-w-5xl mx-auto">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.2 }}
          className="p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20"
        >
          <h2 className="text-3xl font-bold text-blue-400">{stat.value}</h2>
          <p className="text-gray-300 text-sm">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default Stats;