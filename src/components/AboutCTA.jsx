import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import aboutBanner from "../assets/about-banner.png";

export default function AboutCTA() {
  return (
    <section
      className="relative h-[70vh] bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${aboutBanner})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl text-center px-8"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
      >

        <motion.p
          className="uppercase tracking-[6px] text-[#D4AF37] mb-5 font-semibold"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
        >
          Let's Build Together
        </motion.p>

        <motion.h2
          className="text-white text-5xl md:text-7xl font-bold leading-tight mb-8"
          style={{ fontFamily: "Montserrat" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.35,
          }}
        >
          Ready To Start
          <br />
          Your Next Project?
        </motion.h2>

        <motion.div
          className="w-24 h-1 bg-[#D4AF37] mx-auto mb-10"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.55,
          }}
        />

        <motion.p
          className="text-gray-300 text-xl leading-9 max-w-3xl mx-auto mb-12"
          style={{ fontFamily: "Times New Roman" }}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.75,
          }}
        >
          Whether you're planning a residential home, commercial
          development, or infrastructure project, Pacific Projects is
          committed to delivering exceptional quality, innovation, and
          reliability from concept to completion.
        </motion.p>

        <motion.div
          className="flex justify-center gap-6 flex-wrap"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.95,
          }}
        >

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/contact"
              className="bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-10 py-4 rounded-full transition duration-300"
            >
              Contact Us
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/services"
              className="border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold px-10 py-4 rounded-full transition duration-300"
            >
              Our Services
            </Link>
          </motion.div>

        </motion.div>

      </motion.div>
    </section>
  );
}