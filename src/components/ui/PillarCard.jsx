import { motion } from "framer-motion";
import { zoomIn } from "../../animation";

export default function PillarCard({ icon, title, desc }) {
  return (
    <motion.div 
      variants={zoomIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-xl shadow-md text-center cursor-pointer"
    >
      <img src={icon} className="w-12 mx-auto mb-4" />
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </motion.div>
  );
}
