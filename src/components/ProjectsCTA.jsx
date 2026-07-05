import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

import servicesCTA from "../assets/services-cta.png";

export default function ProjectsCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${servicesCTA})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/85"></div>

      {/* Gold Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[32px] border border-[#D4AF37]/20 bg-black/30 backdrop-blur-md p-8 md:p-12 lg:p-16 text-center"
        >

          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold mb-5">
            Let's Build Together
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
            style={{ fontFamily: "Montserrat" }}
          >
            Ready To Build
            <br />
            Your Dream Project?
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-lg text-gray-300 leading-8">
            Whether you're planning a luxury residence, residential building,
            or commercial development, Pacific Projects is committed to
            delivering quality construction, premium craftsmanship and
            exceptional execution.
          </p>

          {/* Contact Button */}

          <div className="mt-12 flex justify-center">

            <Link to="/contact">

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-10 py-4 transition-all duration-300"
              >
                Contact Us

                <ArrowRight size={20} />

              </motion.button>

            </Link>

          </div>

          {/* Divider */}

          <div className="w-full h-px bg-[#D4AF37]/20 my-12"></div>

          {/* Contact Information */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Phone */}

            <div className="flex items-center justify-center gap-4">

              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">

                <Phone
                  size={24}
                  className="text-[#D4AF37]"
                />

              </div>

              <div className="text-left">

                <p className="text-gray-400">
                  Call Us
                </p>

                <a
                  href="tel:+919765189110"
                  className="text-white font-semibold hover:text-[#D4AF37] transition"
                >
                  +91 9765189110
                </a>

              </div>

            </div>

            {/* Email */}

            <div className="flex items-center justify-center gap-4">

              <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">

                <Mail
                  size={24}
                  className="text-[#D4AF37]"
                />

              </div>

              <div className="text-left">

                <p className="text-gray-400">
                  Email Us
                </p>

                <a
                  href="mailto:pacificprojectngp@gmail.com"
                  className="text-white font-semibold hover:text-[#D4AF37] transition"
                >
                  pacificprojectngp@gmail.com
                </a>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}