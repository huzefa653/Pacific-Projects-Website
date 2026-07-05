import { motion } from "framer-motion";
import constructionBg from "../assets/construction-site-bg.png";
import {
  ShieldCheck,
  Clock3,
  HardHat,
  Handshake,
  Ruler,
  Building2,
} from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={34} />,
    title: "Quality Construction",
    description:
      "Every project is executed with premium materials and strict quality standards.",
  },
  {
    icon: <Clock3 size={34} />,
    title: "Timely Delivery",
    description:
      "We value your time and ensure projects are completed within committed timelines.",
  },
  {
    icon: <HardHat size={34} />,
    title: "Expert Workforce",
    description:
      "Our experienced team combines technical expertise with practical execution.",
  },
  {
    icon: <Handshake size={34} />,
    title: "Transparent Communication",
    description:
      "We believe every successful project begins with honest and clear communication.",
  },
  {
    icon: <Ruler size={34} />,
    title: "Precision Engineering",
    description:
      "Attention to detail and engineering accuracy drive every stage of construction.",
  },
  {
    icon: <Building2 size={34} />,
    title: "Modern Construction",
    description:
      "We adopt innovative techniques and efficient construction practices for lasting results.",
  },
];

export default function WhyChooseHighlights() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${constructionBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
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
            What Sets Us Apart
          </motion.p>

          <motion.h2
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
          >
            Building More Than Structures
          </motion.h2>

          <motion.div
            className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.55,
            }}
          />

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-[#181818] border border-[#2B2B2B] rounded-2xl p-8 hover:border-[#D4AF37] transition-all duration-300"
            >

              <motion.div
                whileHover={{
                  scale: 1.12,
                  rotate: 5,
                }}
                transition={{ duration: 0.3 }}
                className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6"
              >
                {feature.icon}
              </motion.div>

              <h3
                className="text-2xl font-bold text-white mb-4"
                style={{ fontFamily: "Montserrat" }}
              >
                {feature.title}
              </h3>

              <p
                className="text-gray-400 leading-8"
                style={{ fontFamily: "Times New Roman" }}
              >
                {feature.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}