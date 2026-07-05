import { motion } from "framer-motion";
import constructionBg from "../assets/construction-site-bg.png";
import {
  ShieldCheck,
  Clock3,
  Users,
  Building2,
} from "lucide-react";

const reasons = [
  {
    icon: <ShieldCheck size={34} />,
    title: "Trusted Quality",
    description:
      "Every project is built with premium materials, engineering precision, and uncompromising quality standards to ensure long-lasting value.",
  },
  {
    icon: <Clock3 size={34} />,
    title: "Quick Response",
    description:
      "Our team responds promptly to every inquiry and provides clear guidance from consultation through project completion.",
  },
  {
    icon: <Users size={34} />,
    title: "Client-First Approach",
    description:
      "We believe every successful project begins with understanding your vision and maintaining transparent communication throughout.",
  },
  {
    icon: <Building2 size={34} />,
    title: "Complete Construction Solutions",
    description:
      "From luxury homes and commercial buildings to renovations and redevelopment, we deliver comprehensive construction services under one roof.",
  },
];

export default function WhyContactUs() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${constructionBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[6px] text-[#D4AF37] mb-4">

            Why Contact Pacific Projects

          </p>

          <h2
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            Building Relationships
            <br />
            Before We Build Projects
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6"></div>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {reasons.map((reason, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-[#181818] border border-[#2B2B2B] rounded-2xl p-8 transition-all duration-300 hover:border-[#D4AF37]"
            >

              <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6">

                {reason.icon}

              </div>

              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "Montserrat" }}
              >
                {reason.title}
              </h3>

              <p
                className="text-gray-400 leading-8"
                style={{ fontFamily: "Times New Roman" }}
              >
                {reason.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}