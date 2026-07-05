import { motion } from "framer-motion";
import commercialBuilding from "../assets/commercial-building.png";
import constructionBg from "../assets/construction-site-bg.png";

export default function CommercialConstruction() {
  return (
    <motion.section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${constructionBg})`,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >

            <motion.p
              className="uppercase tracking-[5px] text-[#D4AF37] mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
            >
              Commercial Construction
            </motion.p>

            <motion.h2
              className="text-5xl font-bold text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.35,
              }}
            >
              Commercial Spaces
              <br />
              Built For Growth.
            </motion.h2>

            <motion.p
              className="text-gray-300 text-lg leading-9 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.5,
              }}
            >
              Pacific Projects delivers world-class commercial buildings
              designed for businesses, offices, retail spaces, and mixed-use
              developments. We focus on functionality, efficiency, premium
              aesthetics, and timely delivery to create workspaces that
              inspire growth and productivity.
            </motion.p>

            <div className="grid grid-cols-2 gap-6">

              <motion.div
                className="border border-[#D4AF37]/30 rounded-xl p-6"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.7,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
              >

                <h3 className="text-[#D4AF37] text-4xl font-bold">
                  25+
                </h3>

                <p className="text-gray-300 mt-2">
                  Commercial Projects
                </p>

              </motion.div>

              <motion.div
                className="border border-[#D4AF37]/30 rounded-xl p-6"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.85,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
              >

                <h3 className="text-[#D4AF37] text-4xl font-bold">
                  99%
                </h3>

                <p className="text-gray-300 mt-2">
                  On-Time Delivery
                </p>

              </motion.div>

            </div>

          </motion.div>

          {/* Right Image */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.03,
            }}
          >

            <img
              src={commercialBuilding}
              alt="Commercial Construction"
              className="w-full rounded-xl border border-[#D4AF37]/40 shadow-2xl hover:scale-[1.02] transition duration-500"
            />

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}