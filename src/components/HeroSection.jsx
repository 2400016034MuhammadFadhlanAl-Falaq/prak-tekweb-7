import { motion } from "framer-motion";
import { fadeUp, fadeRight } from "../animation";
import hero from "../assets/hero.jpg"; 

export default function HeroSection() {
  return (
    <section className="px-6 md:px-20 py-16 grid md:grid-cols-2 gap-10 items-center">

      <motion.div 
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          RUANG EKSPRESI :
          <span className="block text-blue-600">
            Wadah Kreatif & Kompetitif Mahasiswa
          </span>
        </h2>

        <div className="flex gap-3 mt-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Mulai
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg"
          >
            Pelajari
          </motion.button>
        </div>
      </motion.div>

      <motion.img 
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        src={hero}
        className="rounded-xl w-full"
      />
    </section>
  );
}
