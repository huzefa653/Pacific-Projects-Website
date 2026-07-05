import { motion } from "framer-motion";
import coreValues from "../assets/core-values.png";
import citySkylineBg from "../assets/city-skyline-bg.png";
import {
  Trophy,
  ShieldCheck,
  Lightbulb,
  Gem,
  HardHat,
} from "lucide-react";

export default function CoreValues() {
  const values = [
    {
      icon: <Trophy size={28} />,
      title: "Excellence",
      text: "We strive for perfection in every detail, from planning to project completion.",
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Integrity",
      text: "We believe trust is earned through honesty, transparency and accountability.",
    },
    {
      icon: <Lightbulb size={28} />,
      title: "Innovation",
      text: "We embrace modern technology and smarter construction practices to deliver better outcomes.",
    },
    {
      icon: <Gem size={28} />,
      title: "Quality",
      text: "Every material, every process and every finish reflects our commitment to excellence.",
    },
    {
      icon: <HardHat size={28} />,
      title: "Safety",
      text: "People come first. We maintain the highest standards of safety across every project.",
    },
  ];

  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${citySkylineBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT IMAGE */}

        <motion.div
          initial={{ opacity: 0, x: -80, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          whileHover={{
            scale: 1.03,
          }}
        >
          <img
            src={coreValues}
            alt="Core Values"
            className="rounded-xl border border-[#D4AF37]/40 shadow-2xl w-full transition duration-500"
          />
        </motion.div>

        {/* RIGHT CONTENT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >

          <motion.p
            className="uppercase tracking-[5px] text-[#D4AF37] text-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            Our Core Values
          </motion.p>

          <motion.div
            className="w-16 h-[2px] bg-[#D4AF37] mt-3 mb-10"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.35,
            }}
          />

          <div className="grid md:grid-cols-2 gap-8">

            {values.map((value, index) => (

              <motion.div
                key={index}
                className="flex gap-5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: 0.5 + index * 0.15,
                }}
              >

                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] flex-shrink-0"
                >
                  {value.icon}
                </motion.div>

                <div>

                  <h3
                    className="text-xl font-bold text-[#D4AF37] mb-2"
                    style={{ fontFamily: "Montserrat" }}
                  >
                    {value.title}
                  </h3>

                  <p
                    className="text-gray-300 leading-7"
                    style={{ fontFamily: "Times New Roman" }}
                  >
                    {value.text}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
}