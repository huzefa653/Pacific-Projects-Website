import { motion } from "framer-motion";
import { PhoneCall, ArrowRight } from "lucide-react";
import contactCTA from "../assets/contact-cta.png";

export default function ContactCTA() {
  return (
    <section
      className="relative py-28 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${contactCTA})`,
      }}
    >
      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/75"></div>

      {/* Content */}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        <motion.p
          className="uppercase tracking-[6px] text-[#D4AF37] mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Let's Build Together
        </motion.p>

        <motion.h2
          className="text-5xl md:text-6xl font-bold text-white leading-tight mb-8"
          style={{ fontFamily: "Montserrat" }}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
        >
          Your Vision.
          <br />
          Our Commitment.
        </motion.h2>

        <motion.div
          className="w-24 h-1 bg-[#D4AF37] mx-auto mb-10"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.45,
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
            delay: 0.55,
          }}
        >
          Whether you're planning a luxury residence, commercial
          development, apartment project, or renovation, Pacific
          Projects is ready to bring your vision to life with
          engineering excellence, superior craftsmanship, and
          unwavering commitment to quality.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.75,
          }}
        >

          <a
            href="tel:+919765189110"
            className="bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
          >
            <PhoneCall size={20} />

            Call Now
          </a>

          <a
            href="mailto:pacificprojectsngp@gmail.com"
            className="border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
          >
            Get A Quote

            <ArrowRight size={20} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}