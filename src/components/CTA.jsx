import { motion } from "framer-motion";

function CTA() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center mt-20"
    >
      <h2 className="text-3xl font-semibold mb-4">
        Need Reliable Logistics Services?
      </h2>

      <p className="text-gray-300 mb-6">
        Contact us today and let us handle your distribution efficiently.
      </p>

      <button className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-700">
        Contact Us
      </button>
    </motion.div>
  );
}

export default CTA;