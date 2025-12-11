import { motion } from "framer-motion";

export default function TestimonialCard({ img, name, text, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      className="bg-white p-6 rounded-xl shadow-md flex gap-4"
    >
      <img src={img} className="w-14 h-14 rounded-full" />

      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-gray-600 text-sm mt-1">{text}</p>
      </div>
    </motion.div>
  );
}
