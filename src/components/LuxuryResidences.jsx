import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  ArrowRight,
} from "lucide-react";

import luxuryResidences from "../data/luxuryResidences";
import ProjectGalleryModal from "./ProjectGalleryModal";
import luxuryBuildingBg from "../assets/luxury-building-bg.png";

export default function LuxuryResidences() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedResidence, setSelectedResidence] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openGallery = (residence) => {
    setSelectedResidence(residence);
    setCurrentIndex(0);
    setIsOpen(true);
  };

  const closeGallery = () => {
    setIsOpen(false);
    setSelectedResidence(null);
    setCurrentIndex(0);
  };

  return (
    <section
      id="luxury-residences"
      className="relative py-20 lg:py-28 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${luxuryBuildingBg})`,
      }}
    >
      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/85"></div>

      {/* Gold Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_65%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-4">
            Luxury Residences
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            Crafted For
            <br />
            Timeless Living
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] rounded-full mx-auto mt-7"></div>
        </motion.div>

        {/* Residence Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {luxuryResidences.map((residence, index) => (

            <motion.div
              key={residence.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -10,
              }}
              className="group overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#111111]/90 backdrop-blur-md shadow-2xl"
            >

              {/* Image */}

              <div className="overflow-hidden">

                <img
                  src={residence.coverImage}
                  alt={residence.title}
                  className="w-full h-64 md:h-72 lg:h-80 object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="p-8 flex flex-col min-h-[280px]">

                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-white/5 px-4 py-2">

                  <Home
                    size={16}
                    className="text-[#D4AF37]"
                  />

                  <span className="text-[#D4AF37] text-sm font-semibold">
                    Completed Residence
                  </span>

                </div>

                <h3
                  className="text-3xl font-bold text-white mt-6"
                  style={{ fontFamily: "Montserrat" }}
                >
                  {residence.title}
                </h3>

                <p className="text-gray-300 mt-4 leading-7 flex-1">
                  Click below to explore the complete gallery of this luxury residence.
                </p>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() => openGallery(residence)}
                  className="group mt-auto w-full flex items-center justify-center gap-3 rounded-xl bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold py-4 transition-all duration-300"
                >
                  {residence.buttonText}

                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition"
                  />

                </motion.button>

              </div>

            </motion.div>

          ))}

        </div>

        <ProjectGalleryModal
          isOpen={isOpen}
          onClose={closeGallery}
          images={selectedResidence ? selectedResidence.gallery : []}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          title={selectedResidence ? selectedResidence.title : ""}
        />

      </div>
    </section>
  );
}