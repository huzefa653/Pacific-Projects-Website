import { motion } from "framer-motion";
import citySkylineBg from "../assets/city-skyline-bg.png";

const achievements = [
  {
    number: "5+",
    title: "Projects Completed",
    description:
      "Successfully completed residential and commercial construction projects with exceptional quality, precision, and attention to detail.",
  },
  {
    number: "100%",
    title: "Client Satisfaction",
    description:
      "Building lasting relationships through trust, transparency, and consistently exceeding client expectations.",
  },
  {
    number: "40,000+",
    title: "Sq. Ft. Delivered",
    description:
      "Successfully delivered over 40,000 square feet of premium residential and commercial construction with superior craftsmanship.",
  },
  {
    number: "On-Time",
    title: "Project Delivery",
    description:
      "Committed to completing every project within agreed timelines while maintaining uncompromising quality standards.",
  },
  {
    number: "Nagpur",
    title: "Serving Maharashtra",
    description:
      "Proudly headquartered in Nagpur, delivering reliable construction solutions across Maharashtra with a vision for future growth.",
  },
];

export default function Achievements() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${citySkylineBg})`,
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
            Our Achievements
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
            Numbers That Reflect Our Commitment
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

        {/* Achievement Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

          {achievements.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-[#1A1A1A] rounded-2xl border border-[#2B2B2B] hover:border-[#D4AF37] transition-all duration-300 p-8 text-center"
            >

              <motion.h3
                className={`text-[#D4AF37] font-bold mb-5 text-center ${
                  item.number === "40,000+"
                    ? "text-[44px] tracking-[-2px]"
                    : item.number === "Nagpur"
                    ? "text-[46px] tracking-[-2px]"
                    : item.number === "On-Time"
                    ? "text-[44px]"
                    : "text-5xl"
                }`}
                style={{ fontFamily: "Montserrat" }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + index * 0.15,
                }}
              >
                {item.number}
              </motion.h3>

              <h4 className="text-white text-xl font-semibold mb-4">
                {item.title}
              </h4>

              <p
                className="text-gray-400 leading-7"
                style={{ fontFamily: "Times New Roman" }}
              >
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}