import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ctaImage from "../assets/highlights-cta.png";

const MotionLink = motion(Link);

export default function HighlightsCTA() {
  return (
    <section
      className="relative min-h-[88vh] bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${ctaImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl text-center px-8 pt-20"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        {/* Tagline */}

        <motion.p
          className="uppercase tracking-[6px] text-[#D4AF37] mb-5 font-semibold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Our Commitment
        </motion.p>

        {/* Heading */}

        <motion.h2
          className="text-white text-4xl md:text-6xl font-bold leading-tight mb-7"
          style={{ fontFamily: "Montserrat" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          Building Trust,
          <br />
          <span className="text-[#D4AF37]">
            Delivering Excellence.
          </span>
        </motion.h2>

        {/* Divider */}

        <motion.div
          className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.55 }}
        />

        {/* Description */}

        <motion.p
          className="text-gray-300 text-lg md:text-xl leading-9 max-w-3xl mx-auto mb-10"
          style={{ fontFamily: "Times New Roman" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Every structure we create reflects our commitment to quality,
          innovation, precision engineering, and long-term client
          relationships. At Pacific Projects, we don't just construct
          buildings—we build confidence, trust, and communities that
          stand the test of time.
        </motion.p>

        {/* Buttons */}

        <motion.div
          className="flex justify-center gap-6 flex-wrap pb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <MotionLink
            to="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="bg-[#D4AF37] text-black font-semibold px-10 py-4 rounded-full hover:bg-[#E6C65A] transition duration-300"
          >
            Get A Quote
          </MotionLink>

          <MotionLink
            to="/projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold px-10 py-4 rounded-full transition duration-300"
          >
            View Projects
          </MotionLink>
        </motion.div>
      </motion.div>
    </section>
  );
}