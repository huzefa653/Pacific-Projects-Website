import { motion } from "framer-motion";
import contactHero from "../assets/contact-hero.png";

export default function ContactHero() {
  return (
    <section className="relative h-[75vh] overflow-hidden">

      {/* Background Image */}
      <img
        src={contactHero}
        alt="Contact Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 h-full">
        <div className="max-w-7xl mx-auto h-full flex items-center px-8 pt-28">

          <div>

            <motion.p
              className="uppercase tracking-[6px] text-[#D4AF37] text-sm mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Contact Us
            </motion.p>

            <motion.h1
              className="text-6xl md:text-7xl font-extrabold leading-tight text-white"
              style={{ fontFamily: "Montserrat" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
            >
              LET'S BUILD
              <br />
              <span className="text-[#D4AF37]">
                SOMETHING EXTRAORDINARY
              </span>
            </motion.h1>

            <motion.div
              className="w-40 h-[3px] bg-[#D4AF37] mt-8 mb-8"
              initial={{ width: 0 }}
              whileInView={{ width: 160 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.45,
              }}
            />

            <motion.p
              className="text-2xl text-gray-200 max-w-3xl leading-10"
              style={{ fontFamily: "Times New Roman" }}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
            >
              Have a project in mind? Pacific Projects is here to
              transform your vision into reality through exceptional
              craftsmanship, engineering excellence, and unwavering
              commitment to quality.
            </motion.p>

          </div>

        </div>
      </div>

    </section>
  );
}