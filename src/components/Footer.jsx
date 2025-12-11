import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="bg-blue-600 text-white text-center py-10 mt-10"
    >
      <p className="text-lg font-semibold">Ruang Ekspresi</p>
      <p className="text-sm mt-2">© 2025 All Rights Reserved</p>
    </motion.footer>
  );
}
