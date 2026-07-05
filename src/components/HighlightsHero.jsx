import { motion } from "framer-motion";
import heroImage from "../assets/construction-hero.png";

export default function HighlightsHero() {
  return (
    <section className="relative h-[70vh] flex items-center overflow-hidden">

      {/* Animated Background */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 8,
          ease: "easeOut",
        }}
      >
        <img
          src={heroImage}
          alt="Highlights Hero"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <motion.div
        className="relative max-w-7xl mx-auto px-8 text-white pt-20"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
      >

        <motion.p
          className="uppercase tracking-[6px] text-[#D4AF37] mb-4 font-semibold"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
        >
          Our Highlights
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl font-bold leading-tight"
          style={{ fontFamily: "Montserrat" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.35,
          }}
        >
          Excellence <br />
          In Every Project
        </motion.h1>

        <motion.div
          className="w-24 h-1 bg-[#D4AF37] my-8"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.55,
          }}
        />

        <motion.p
          className="text-xl text-gray-300 max-w-2xl leading-9"
          style={{ fontFamily: "Times New Roman" }}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.75,
          }}
        >
          Every milestone reflects our commitment to quality,
          innovation, and client satisfaction. From residential
          developments to commercial infrastructure, Pacific
          Projects continues to build spaces that inspire trust
          and deliver lasting value.
        </motion.p>

      </motion.div>

    </section>
  );
}