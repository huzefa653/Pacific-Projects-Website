import { motion } from "framer-motion";
import projectsHero from "../assets/projects-hero.png";

export default function ProjectsHero() {
  return (
    <section className="relative h-[75vh] overflow-hidden">

      {/* Background Image */}

      <motion.img
        src={projectsHero}
        alt="Projects Hero"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 8,
          ease: "easeOut",
        }}
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/60"></div>

      {/* Left Gradient */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent"></div>

      {/* Content */}

      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-8 w-full">

          <motion.p
            className="uppercase tracking-[6px] text-[#D4AF37] text-sm mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
            }}
          >
            Our Portfolio
          </motion.p>

          <motion.h1
            className="text-6xl md:text-7xl font-extrabold leading-tight text-white"
            style={{ fontFamily: "Montserrat" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            PROJECTS THAT
            <br />

            <span className="text-[#D4AF37]">
              SPEAK FOR THEMSELVES
            </span>

          </motion.h1>

          <motion.div
            className="w-40 h-[3px] bg-[#D4AF37] mt-8 mb-8"
            initial={{ width: 0 }}
            whileInView={{ width: 160 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.45,
            }}
          />

          <motion.p
            className="text-2xl text-gray-200 max-w-3xl leading-10"
            style={{ fontFamily: "Times New Roman" }}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.6,
            }}
          >
            Explore our portfolio of completed, ongoing, and upcoming
            developments that showcase Pacific Projects' commitment to
            quality, precision, innovation, and timeless craftsmanship.
          </motion.p>

        </div>

      </div>

    </section>
  );
}