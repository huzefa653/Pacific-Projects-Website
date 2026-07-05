import { motion } from "framer-motion";
import aboutBanner from "../assets/about-banner.png";

export default function AboutHero() {
  return (
    <section
      className="relative h-[70vh] bg-cover bg-center flex items-center overflow-hidden"
      style={{
        backgroundImage: `url(${aboutBanner})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <motion.div
        className="relative max-w-7xl mx-auto px-8 w-full"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
      >
        <motion.p
          className="uppercase tracking-[6px] text-[#D4AF37] text-sm mb-5"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          About Us
        </motion.p>

        <motion.h1
          className="text-6xl md:text-7xl font-extrabold leading-tight"
          style={{ fontFamily: "Montserrat" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          ABOUT
          <br />
          <span className="text-[#D4AF37]">
            PACIFIC PROJECTS
          </span>
        </motion.h1>

        {/* Gold Divider */}
        <motion.div
          className="w-40 h-[3px] bg-[#D4AF37] mt-7 mb-7"
          initial={{ width: 0 }}
          whileInView={{ width: 160 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.6,
          }}
        ></motion.div>

        <motion.p
          className="text-2xl text-gray-200"
          style={{ fontFamily: "Times New Roman" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.8,
          }}
        >
          Building the Future with Excellence
        </motion.p>
      </motion.div>
    </section>
  );
}