import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animation";
import project from "../assets/project.jpg";


export default function ProjectShowcase() {
  return (
    <section className="px-6 md:px-20 py-14">

      <motion.h2 
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center text-3xl font-bold mb-10"
      >
        Showcase Student Projects
      </motion.h2>

      <div className="bg-blue-50 p-6 rounded-xl grid md:grid-cols-2 gap-8">
        
        <motion.div 
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="font-semibold text-blue-600">UI/UX Project</span>
          <h3 className="text-3xl font-bold mt-2 mb-4">Creative Portfolio Platform</h3>

          <p className="text-gray-600 mb-6">
            Platform yang mendukung mahasiswa menampilkan karya visual dan desain digital.
          </p>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg"
          >
            Lihat Project
          </motion.button>
        </motion.div>

        <motion.img 
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src={project} 
          className="rounded-xl w-full"
        />
      </div>
    </section>
  );
}
