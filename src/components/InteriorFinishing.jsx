import { motion } from "framer-motion";
import renovationInterior from "../assets/renovation-interior.png";
import luxuryBuildingBg from "../assets/luxury-building-bg.png";

export default function InteriorFinishing() {
  return (
    <motion.section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${luxuryBuildingBg})`,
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

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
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
              src={renovationInterior}
              alt="Interior Finishing"
              className="w-full rounded-2xl border border-[#D4AF37]/40 shadow-2xl hover:scale-[1.02] transition duration-500"
            />
          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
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
                delay: 0.25,
              }}
            >
              Interior Finishing
            </motion.p>

            <motion.h2
              className="text-5xl font-bold text-white leading-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.35,
              }}
            >
              Elegant
              <br />
              Interior Spaces.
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
              Our interior finishing services combine premium materials,
              modern craftsmanship, and thoughtful design to create
              luxurious living and working environments. Every detail,
              from flooring to ceilings, is executed with precision,
              ensuring timeless beauty and superior quality.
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
                  Premium
                </h3>
                <p className="text-gray-300 mt-2">
                  Materials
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
                  Luxury
                </h3>
                <p className="text-gray-300 mt-2">
                  Finishes
                </p>
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}