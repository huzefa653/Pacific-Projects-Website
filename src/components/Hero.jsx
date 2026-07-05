import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import constructionHero from "../assets/construction-hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">

      {/* Animated Background */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 8,
          ease: "easeOut",
        }}
        className="absolute inset-0"
      >
        <img
          src={constructionHero}
          alt="Pacific Projects"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/25"></div>

      {/* Left Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b]/95 via-[#0b0b0b]/70 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-8xl mx-auto w-full px-12 lg:px-20">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="uppercase font-black leading-[0.88]"
          style={{ fontFamily: "Montserrat" }}
        >
          <span className="block text-white text-6xl lg:text-7xl">
            BUILDING THE
          </span>

          <span className="block text-6xl lg:text-7xl">
            <span className="text-[#D4AF37]">
              FUTURE
            </span>

            <span className="text-white">
              {" "}OF
            </span>
          </span>

          <span className="block text-white text-6xl lg:text-7xl">
            CONSTRUCTION
          </span>
        </motion.h1>

        {/* Animated Gold Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 130 }}
          transition={{
            duration: 0.8,
            delay: 0.8,
          }}
          className="h-1 bg-[#D4AF37] mt-10"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
          }}
          className="mt-10 max-w-2xl text-gray-200 text-xl leading-10"
          style={{ fontFamily: "Times New Roman" }}
        >
          Pacific Projects is a trusted construction company delivering
          premium residential, commercial and infrastructure projects with
          exceptional engineering, uncompromising quality and timely
          execution.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 1.2,
          }}
          className="mt-12 flex gap-6"
        >
          <Link
            to="/projects"
            className="bg-[#D4AF37] text-black px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          >
            Explore Projects
          </Link>

          <Link
            to="/contact"
            className="border border-[#D4AF37] text-[#D4AF37] px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:scale-105"
          >
            Contact Us
          </Link>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-8 h-14 border-2 border-[#D4AF37] rounded-full flex justify-center">
          <div className="w-1.5 h-4 bg-[#D4AF37] rounded-full mt-2"></div>
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;