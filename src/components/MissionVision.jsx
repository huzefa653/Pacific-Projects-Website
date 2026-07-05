import { motion } from "framer-motion";
import missionVision from "../assets/mission-vision.png";
import constructionBg from "../assets/construction-hero.png";
import { Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${constructionBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >

          <motion.p
            className="uppercase tracking-[5px] text-[#D4AF37] text-sm mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Our Mission & Vision
          </motion.p>

          <motion.div
            className="w-16 h-[2px] bg-[#D4AF37] mb-12"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.35,
            }}
          />

          {/* Mission */}

          <motion.div
            className="flex gap-6 mb-14"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
          >

            <motion.div
              whileHover={{ scale: 1.08 }}
              className="flex items-center justify-center w-20 h-20 rounded-full border border-[#D4AF37] text-[#D4AF37]"
            >
              <Target size={34} />
            </motion.div>

            <div>

              <h3
                className="text-2xl font-bold text-[#D4AF37] mb-4"
                style={{ fontFamily: "Montserrat" }}
              >
                OUR MISSION
              </h3>

              <p
                className="text-gray-300 leading-8 text-lg"
                style={{ fontFamily: "Times New Roman" }}
              >
                At Pacific Projects, our mission is to transform ideas into
                enduring landmarks by delivering innovative, sustainable and
                high-quality construction solutions.

                We are committed to exceeding client expectations through
                transparent communication, precision engineering, timely
                execution and uncompromising workmanship while building lasting
                relationships founded on trust and integrity.
              </p>

            </div>

          </motion.div>

          {/* Vision */}

          <motion.div
            className="flex gap-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.8,
            }}
          >

            <motion.div
              whileHover={{ scale: 1.08 }}
              className="flex items-center justify-center w-20 h-20 rounded-full border border-[#D4AF37] text-[#D4AF37]"
            >
              <Eye size={34} />
            </motion.div>

            <div>

              <h3
                className="text-2xl font-bold text-[#D4AF37] mb-4"
                style={{ fontFamily: "Montserrat" }}
              >
                OUR VISION
              </h3>

              <p
                className="text-gray-300 leading-8 text-lg"
                style={{ fontFamily: "Times New Roman" }}
              >
                To become one of India's most trusted construction and
                infrastructure companies by creating spaces that inspire,
                strengthen communities and stand the test of time through
                innovation, quality and unwavering commitment to excellence.
              </p>

            </div>

          </motion.div>

        </motion.div>

        {/* RIGHT IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          whileHover={{
            scale: 1.03,
          }}
        >

          <img
            src={missionVision}
            alt="Mission Vision"
            className="rounded-xl border border-[#D4AF37]/40 shadow-2xl w-full transition duration-500"
          />

        </motion.div>

      </div>
    </section>
  );
}