import { motion } from "framer-motion";
import { MapPinned, ExternalLink } from "lucide-react";
import citySkylineBg from "../assets/city-skyline-bg.png";

export default function GoogleMap() {
  return (
    <section
      className="relative py-24 overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${citySkylineBg})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[6px] text-[#D4AF37] mb-4">

            Visit Our Office

          </p>

          <h2
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            Find Us On The Map
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6"></div>

        </motion.div>

        {/* Map */}

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-2xl border border-[#D4AF37]/30 shadow-2xl"
        >

          <iframe
            title="Pacific Projects Location"
            src="https://www.google.com/maps?q=Ground+Floor,+Maimoon+Apartments,+Opp.+Ratan+Towers,+Shantinagar,+Nagpur,+440002&output=embed"
            width="100%"
            height="520"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          ></iframe>

        </motion.div>

        {/* Bottom Section */}

        <motion.div
          className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#181818] border border-[#2B2B2B] rounded-2xl p-8"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
        >

          <div className="flex items-center gap-5">

            <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">

              <MapPinned size={30} />

            </div>

            <div>

              <h3 className="text-white text-2xl font-bold">

                Pacific Projects

              </h3>

              <p className="text-gray-300 mt-2">

                Ground Floor, Maimoon Apartments,
                Opp. Ratan Towers,
                Shatinagar,
                Nagpur - 440002

              </p>

            </div>

          </div>

          <a
            href="https://share.google/bZ70mjSHQsujEzzMn"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 flex items-center gap-3"
          >

            <ExternalLink size={20} />

            Open In Google Maps

          </a>

        </motion.div>

      </div>

    </section>
  );
}