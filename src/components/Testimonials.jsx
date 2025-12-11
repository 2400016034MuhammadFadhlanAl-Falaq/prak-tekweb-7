import { motion } from "framer-motion";
import { fadeUp } from "../animation";
import TestimonialCard from "./ui/TestimonialCard";

import u1 from "../assets/testimonials/user1.svg";
import u2 from "../assets/testimonials/user2.svg";

export default function Testimonials() {
  const data = [
    { img: u1, name: "Budi Santoso", text: "Pengalaman yang luar biasa." },
    { img: u2, name: "Siti Ayu", text: "Sangat membantu pengembangan diri." },
    { img: u1, name: "Andi Pratama", text: "Banyak kesempatan kolaborasi." },
  ];

  return (
    <section className="px-6 md:px-20 py-14">
      <div className="grid md:grid-cols-3 gap-6">
        {data.map((t, i) => (
          <TestimonialCard key={i} {...t} index={i} />
        ))}
      </div>
    </section>
  );
}
