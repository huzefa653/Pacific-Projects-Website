import { motion } from "framer-motion";
import renovationImage from "../assets/renovation-redevelopment.png";
import constructionBg from "../assets/construction-hero.png";

export default function RenovationRedevelopment() {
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
              Renovation & Redevelopment
            </motion.p>

            <motion.h2
              className="text-5xl font-bold leading-tight mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: 0.35,
              }}
            >
              Transforming Existing
              <br />
              Spaces Into New Possibilities.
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
              We specialize in breathing new life into existing buildings
              through comprehensive renovation and redevelopment solutions.
              Whether it's modernizing residential properties, upgrading
              commercial spaces, or revitalizing aging structures, we combine
              innovation, engineering expertise, and premium craftsmanship to
              deliver spaces that are safer, smarter, and built for the future.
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
                  Modern
                </h3>

                <p className="text-gray-300 mt-2">
                  Design Solutions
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
                  Sustainable
                </h3>

                <p className="text-gray-300 mt-2">
                  Construction Practices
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
              src={renovationImage}
              alt="Renovation & Redevelopment"
              className="w-full rounded-xl border border-[#D4AF37]/40 shadow-2xl hover:scale-[1.02] transition duration-500"
            />

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
}