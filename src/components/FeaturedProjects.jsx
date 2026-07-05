import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import projects from "../data/projects";
import ProjectGalleryModal from "./ProjectGalleryModal";
import citySkylineBg from "../assets/city-skyline-bg.png";

export default function FeaturedProjects() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openGallery = (project) => {
    setSelectedProject(project);
    setCurrentIndex(0);
    setIsOpen(true);
  };

  const closeGallery = () => {
    setIsOpen(false);
    setSelectedProject(null);
    setCurrentIndex(0);
  };

  return (
    <section
      id="featured-projects"
      className="relative py-20 lg:py-28 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${citySkylineBg})`,
      }}
    >
      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/85"></div>

      {/* Gold Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_60%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-4">
            Featured Projects
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            Building Landmarks
            <br />
            Creating Legacies
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] rounded-full mx-auto mt-7"></div>
        </motion.div>

        {projects.map((project, index) => {
          const StatusIcon = project.icon;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center mb-28"
            >
              {/* Image */}

              <div className={index % 2 ? "lg:order-2" : ""}>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-[#111111]/90 backdrop-blur-md p-3 shadow-2xl"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-[300px] sm:h-[420px] lg:h-[560px] object-cover rounded-2xl transition duration-700 hover:scale-105"
                  />
                </motion.div>

              </div>

              {/* Content */}

              <div className={index % 2 ? "lg:order-1" : ""}>

                <div
                  className={`inline-flex items-center gap-3 px-5 py-2 rounded-full border bg-white/5 backdrop-blur-md ${project.borderColor}`}
                >
                  <StatusIcon
                    size={18}
                    className={project.statusColor}
                  />

                  <span
                    className={`font-semibold ${project.statusColor}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-8"
                  style={{ fontFamily: "Montserrat" }}
                >
                  {project.title}
                </h2>

                <div className="flex flex-wrap items-center gap-3 text-gray-400 mt-5">

                  <MapPin
                    size={18}
                    className="text-[#D4AF37]"
                  />

                  <span>{project.location}</span>

                  <span>•</span>

                  <span>{project.type}</span>

                  <span>•</span>

                  <span>{project.year}</span>

                </div>

                <p
                  className="text-gray-300 text-lg leading-9 mt-8 mb-10"
                  style={{ fontFamily: "Times New Roman" }}
                >
                  {project.shortDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">

                  {project.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-[#D4AF37]"
                      />

                      <span>{feature}</span>

                    </div>

                  ))}

                </div>

                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() => openGallery(project)}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-8 py-4 transition-all duration-300"
                >
                  {project.buttonText}

                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition"
                  />
                </motion.button>

              </div>

            </motion.div>
          );
        })}

        <ProjectGalleryModal
          isOpen={isOpen}
          onClose={closeGallery}
          images={selectedProject ? selectedProject.gallery : []}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          title={selectedProject ? selectedProject.title : ""}
        />

      </div>
    </section>
  );
}