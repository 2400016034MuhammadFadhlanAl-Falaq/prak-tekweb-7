import { motion } from "framer-motion";
import logo from "../assets/logo.svg";
export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full flex items-center justify-between px-6 md:px-16 py-4 shadow-sm bg-white"
    >
      <div className="flex items-center gap-3">
        <img src={logo} alt="Logo" className="w-8" />
        <h1 className="font-bold text-lg">Ruang Ekspresi</h1>
      </div>

      <ul className="hidden md:flex gap-8 text-gray-600">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Program</li>
        <li className="hover:text-blue-600 cursor-pointer">Projects</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </motion.nav>
  );
}
