import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import luxuryBuildingBg from "../assets/luxury-building-bg.png";

export default function ContactInfo() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {

    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Full Name is required.";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required.";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-digit mobile number.";
    }

    if (!formData.service)
      newErrors.service = "Please select a service.";

    if (!formData.message.trim())
      newErrors.message = "Please enter your message.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form submitted successfully!");
    }
  };

  return (

    <section
  className="relative py-24 overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage: `url(${luxuryBuildingBg})`,
  }}
>

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[6px] text-[#D4AF37] mb-4">

            Get In Touch

          </p>

          <h2
            className="text-5xl font-bold text-white"
            style={{ fontFamily: "Montserrat" }}
          >
            We'd Love To Hear
            <br />
            From You
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6"></div>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="bg-[#181818] rounded-2xl border border-[#2B2B2B] p-8 mb-8">

              <div className="flex items-center gap-5 mb-6">

                <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
                  <Phone size={30} />
                </div>

                <div>

                  <h3 className="text-2xl font-bold text-white">

                    Primary Contact

                  </h3>

                  <a
                    href="tel:+919765189110"
                    className="text-[#D4AF37] text-xl hover:underline"
                  >
                    +91 97651 89110
                  </a>

                </div>

              </div>

              <div className="border-t border-[#2B2B2B] pt-6">

                <h4 className="text-white font-semibold mb-3">
                  Alternate Contacts
                </h4>

                <div className="space-y-2">

                  <a
                    href="tel:+918329970828"
                    className="block text-gray-300 hover:text-[#D4AF37]"
                  >
                    +91 83299 70828
                  </a>

                  <a
                    href="tel:+917020138429"
                    className="block text-gray-300 hover:text-[#D4AF37]"
                  >
                    +91 70201 38429
                  </a>

                  <a
                    href="tel:+918435152000"
                    className="block text-gray-300 hover:text-[#D4AF37]"
                  >
                    +91 84351 52000
                  </a>

                </div>

              </div>

            </div>

            <div className="space-y-6">

              <div className="bg-[#181818] border border-[#2B2B2B] rounded-xl p-6 flex gap-5">

                <div className="text-[#D4AF37]">
                  <Mail size={28} />
                </div>

                <div>

                  <h3 className="text-white text-xl font-semibold mb-2">
                    Email Address
                  </h3>

                  <a
                    href="mailto:pacificprojectsngp@gmail.com"
                    className="text-gray-300 hover:text-[#D4AF37]"
                  >
                    pacificprojectsngp@gmail.com
                  </a>

                </div>

              </div>

              <div className="bg-[#181818] border border-[#2B2B2B] rounded-xl p-6 flex gap-5">

                <div className="text-[#D4AF37]">
                  <MapPin size={28} />
                </div>

                <div>

                  <h3 className="text-white text-xl font-semibold mb-2">
                    Office Address
                  </h3>

                  <p className="text-gray-300 leading-8">

                    Ground Floor, Maimoon Apartments,
                    Opp. Ratan Towers,
                    Shantinagar,
                    Nagpur - 440002

                  </p>

                </div>

              </div>

              <div className="bg-[#181818] border border-[#2B2B2B] rounded-xl p-6 flex gap-5">

                <div className="text-[#D4AF37]">
                  <Clock size={28} />
                </div>

                <div>

                  <h3 className="text-white text-xl font-semibold mb-2">
                    Business Hours
                  </h3>

                  <p className="text-gray-300">
                    Monday – Saturday
                  </p>

                  <p className="text-[#D4AF37]">
                    9:00 AM – 7:00 PM
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <form
              onSubmit={handleSubmit}
              className="bg-[#181818] border border-[#2B2B2B] rounded-2xl p-10"
            >

              <h3
                className="text-3xl font-bold text-white mb-8"
                style={{ fontFamily: "Montserrat" }}
              >
                Send Us A Message
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#333] rounded-lg px-5 py-4 text-white outline-none focus:border-[#D4AF37]"
                  />                  {errors.name && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.name}
                    </p>
                  )}

                </div>

                <div>

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#333] rounded-lg px-5 py-4 text-white outline-none focus:border-[#D4AF37]"
                  />

                  {errors.email && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.email}
                    </p>
                  )}

                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">

                <div>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#333] rounded-lg px-5 py-4 text-white outline-none focus:border-[#D4AF37]"
                  />

                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.phone}
                    </p>
                  )}

                </div>

                <div>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-[#111111] border border-[#333] rounded-lg px-5 py-4 text-white outline-none focus:border-[#D4AF37]"
                  >
                    <option value="">Select Service</option>
                    <option>Residential Construction</option>
                    <option>Commercial Construction</option>
                    <option>Apartment Projects</option>
                    <option>Renovation & Redevelopment</option>
                    <option>Interior Finishing</option>
                    <option>General Inquiry</option>
                  </select>

                  {errors.service && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.service}
                    </p>
                  )}

                </div>

              </div>

              <div className="mt-6">

                <textarea
                  rows="6"
                  name="message"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#111111] border border-[#333] rounded-lg px-5 py-4 text-white outline-none resize-none focus:border-[#D4AF37]"
                />

                {errors.message && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.message}
                  </p>
                )}

              </div>

              <button
                type="submit"
                className="mt-8 w-full bg-[#D4AF37] hover:bg-[#E6C65A] text-black font-semibold py-4 rounded-full transition-all duration-300 hover:scale-105"
              >
                Send Inquiry
              </button>

              <p className="text-center text-gray-400 mt-6 text-sm">
                We typically respond within 24 hours.
              </p>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
}