import { motion } from "framer-motion";
import {
  Building2,
  Building,
  HardHat,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "8+",
    label: "Completed Projects",
  },
  {
    icon: Building,
    value: "40,000+",
    label: "Sq. Ft. Delivered",
  },
  {
    icon: HardHat,
    value: "60,000+",
    label: "Sq. Ft. Under Development",
  },
  {
    icon: Award,
    value: "5+",
    label: "Years of Excellence",
  },
];

export default function ProjectStats() {
  return (
    <section className="relative py-20 lg:py-28 bg-[#080808] overflow-hidden">
      {/* Background Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-4">
            Pacific Projects
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            Numbers That
            <br />
            Define Excellence
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] rounded-full mx-auto mt-7" />
        </motion.div>

        {/* Stats */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-3xl border border-[#D4AF37]/20 bg-[#111111] p-6 lg:p-8 text-center shadow-xl"
              >
                <div className="w-16 h-16 mx-auto rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 flex items-center justify-center">
                  <Icon
                    size={30}
                    className="text-[#D4AF37]"
                  />
                </div>

                <h3
                  className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold text-white"
                  style={{ fontFamily: "Montserrat" }}
                >
                  {stat.value}
                </h3>

                <p className="mt-4 text-gray-400 leading-7">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}