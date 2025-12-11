import { motion } from "framer-motion";
import PillarCard from "./ui/PillarCard";
import { fadeUp } from "../animation";

import p1 from "../assets/testimonials/pillar-1.svg";
import p2 from "../assets/testimonials/pillar-2.svg";
import p3 from "../assets/testimonials/pillar-3.svg";
import p4 from "../assets/testimonials/pillar-4.svg";

export default function PillarsSection() {
  const pillars = [
    { icon: p1, title: "Kreativitas", desc: "Mendukung ide dan inovasi." },
    { icon: p2, title: "Kolaborasi", desc: "Membangun kerja sama tim." },
    { icon: p3, title: "Kompetisi", desc: "Mengasah daya saing mahasiswa." },
    { icon: p4, title: "Ekspresi", desc: "Menjadi ruang menunjukkan karya." },
  ];

  return (
    <section className="px-6 md:px-20 py-14">
      
      <motion.h2 
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center text-3xl font-bold mb-10"
      >
        Empat Pilar Ruang Ekspresi
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {pillars.map((p, i) => (
          <PillarCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
