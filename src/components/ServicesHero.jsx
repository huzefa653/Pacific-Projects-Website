import { motion } from "framer-motion";
import heroImage from "../assets/construction-hero.png";

export default function ServicesHero() {
  return (
    <section className="relative h-[80vh] overflow-hidden">

      <img
        src={heroImage}
        alt="Services"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-6">

          <motion.p
            className="uppercase tracking-[6px] text-[#D4AF37] mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            OUR SERVICES
          </motion.p>

          <motion.h1
            className="text-6xl md:text-7xl font-bold leading-tight mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: "easeOut",
            }}
          >

            Building Tomorrow,

            <br />

            With Precision Today.

          </motion.h1>

          <motion.p
            className="text-gray-300 text-xl max-w-3xl leading-9"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: "easeOut",
            }}
          >

            From luxury residences to commercial developments,
            Pacific Projects delivers innovative construction
            solutions that combine engineering excellence,
            craftsmanship, and uncompromising quality.

          </motion.p>

        </div>

      </div>

    </section>
  );
}