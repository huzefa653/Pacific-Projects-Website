import { motion } from "framer-motion";
import storyImage from "../assets/about-story.png";
import luxuryBuildingBg from "../assets/luxury-building-bg.png";

export default function OurStory() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${luxuryBuildingBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.03,
            }}
          >
            <img
              src={storyImage}
              alt="Our Story"
              className="w-full rounded-2xl shadow-2xl border border-[#D4AF37]/30 transition duration-500"
            />
          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
            }}
          >

            <motion.p
              className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              Our Story
            </motion.p>

            <motion.h2
              className="text-5xl md:text-6xl font-bold text-white leading-tight mb-8"
              style={{ fontFamily: "Montserrat" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.7,
              }}
            >
              Building Excellence,
              <br />
              One Project At A Time.
            </motion.h2>

            <motion.div
              className="w-24 h-1 bg-[#D4AF37] mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.5,
              }}
            />

            <motion.p
              className="text-gray-300 text-lg leading-9 mb-6"
              style={{ fontFamily: "Times New Roman" }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.65,
                duration: 0.7,
              }}
            >
              Pacific Projects is a modern construction company dedicated to
              delivering exceptional residential, commercial, and infrastructure
              solutions. By combining engineering expertise, innovative thinking,
              and meticulous execution, we transform ambitious ideas into
              enduring realities.
            </motion.p>

            <motion.p
              className="text-gray-300 text-lg leading-9"
              style={{ fontFamily: "Times New Roman" }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.85,
                duration: 0.7,
              }}
            >
              Every project reflects our commitment to quality, integrity,
              and long-term value, ensuring that we build not just structures,
              but lasting relationships and stronger communities.
            </motion.p>

          </motion.div>

        </div>

      </div>
    </section>
  );
}