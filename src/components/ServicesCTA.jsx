import { motion } from "framer-motion";
import servicesCTA from "../assets/services-cta.png";

export default function ServicesCTA() {
  return (
    <motion.section
      className="relative py-32 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${servicesCTA})`,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">

        <motion.p
          className="uppercase tracking-[5px] text-[#D4AF37] mb-5"
          initial={{ opacity: 0, y: 20 }}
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
          className="text-5xl md:text-6xl font-bold text-white leading-tight mb-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.35,
          }}
        >
          Ready To Build Your
          <br />
          Dream Project?
        </motion.h2>

        <motion.div
          className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.5,
          }}
        />

        <motion.p
          className="text-gray-300 text-xl max-w-3xl mx-auto leading-9 mb-12"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.65,
          }}
        >
          Whether it's a luxury residence, commercial development,
          apartment project, or redevelopment, Pacific Projects is
          committed to delivering exceptional quality, innovative
          engineering, and timely execution from concept to completion.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.85,
          }}
        >

          <motion.a
            href="/contact"
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-10 py-4 rounded-full transition duration-300"
          >
            Get Free Consultation
          </motion.a>

          <motion.a
            href="/projects"
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold px-10 py-4 rounded-full transition duration-300"
          >
            View Our Projects
          </motion.a>

        </motion.div>

      </div>
    </motion.section>
  );
}