import { motion } from "framer-motion";
import citySkylineBg from "../assets/city-skyline-bg.png";
import {
  ShieldCheck,
  Clock3,
  Award,
  Users,
} from "lucide-react";

const reasons = [
  {
    icon: <ShieldCheck size={34} />,
    title: "Quality Without Compromise",
    description:
      "Every project is executed using premium materials, skilled craftsmanship, and rigorous quality standards to ensure long-lasting value.",
  },
  {
    icon: <Clock3 size={34} />,
    title: "Timely Project Delivery",
    description:
      "We understand the importance of deadlines and are committed to delivering projects on schedule without compromising quality.",
  },
  {
    icon: <Award size={34} />,
    title: "Engineering Excellence",
    description:
      "Our team combines technical expertise with innovative construction practices to deliver structurally sound and visually appealing spaces.",
  },
  {
    icon: <Users size={34} />,
    title: "Client-Centric Approach",
    description:
      "From consultation to project handover, we prioritize transparent communication and long-term relationships built on trust.",
  },
];

export default function WhyPacificProjects() {
  return (
    <motion.section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${citySkylineBg})`,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >

          <motion.p
            className="uppercase tracking-[6px] text-[#D4AF37] mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            Why Pacific Projects
          </motion.p>

          <motion.h2
            className="text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
          >
            Building Confidence Through
            <br />
            Every Project
          </motion.h2>

          <motion.div
            className="w-24 h-1 bg-[#D4AF37] mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.55,
            }}
          />

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {reasons.map((reason, index) => (

            <motion.div
              key={index}
              className="bg-[#181818] border border-[#2E2E2E] rounded-xl p-8 hover:border-[#D4AF37] transition duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.15,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
            >

              <motion.div
                className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6"
                whileHover={{
                  rotate: 8,
                  scale: 1.12,
                }}
                transition={{ duration: 0.3 }}
              >
                {reason.icon}
              </motion.div>

              <h3 className="text-2xl font-bold mb-4">
                {reason.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {reason.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.section>
  );
}