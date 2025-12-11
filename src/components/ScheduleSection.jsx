import { motion } from "framer-motion";
import { fadeUp } from "../animation";

export default function ScheduleSection() {
  return (
    <section className="px-6 md:px-20 py-14">
      
      <motion.h2 
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center text-3xl font-bold mb-10"
      >
        Jadwal & Program Kegiatan
      </motion.h2>

      <motion.div 
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-white p-6 rounded-xl shadow-md"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-xl">Sharing Session</h3>
          <span className="text-blue-600 font-semibold">Setiap Sabtu</span>
        </div>

        <p className="text-gray-600">
          Program mingguan untuk berdiskusi, membahas ide, dan presentasi karya.
        </p>
      </motion.div>

    </section>
  );
}
