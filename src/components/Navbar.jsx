import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/pacific-logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Highlights", path: "/highlights" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-24">

          {/* Logo */}

          <Link
            to="/"
            className="flex items-center gap-4"
          >
            <img
              src={logo}
              alt="Pacific Projects"
              className="h-16 w-auto object-contain"
            />

            <div>

              <h1
                className="text-2xl lg:text-3xl font-black text-white leading-none"
                style={{ fontFamily: "Montserrat" }}
              >
                PACIFIC PROJECTS
              </h1>

              <p
                className="text-[#D4AF37] italic text-sm lg:text-base mt-1"
                style={{ fontFamily: "Times New Roman" }}
              >
                Building Tomorrow, Turning Vision Into Reality.
              </p>

            </div>

          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden lg:flex items-center gap-10">

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `transition duration-300 font-medium ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-white hover:text-[#D4AF37]"
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

            <Link
              to="/contact"
              className="bg-[#D4AF37] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#E6C65A] hover:scale-105 transition-all duration-300"
            >
              Get a Quote
            </Link>

          </nav>

          {/* Mobile Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {isOpen && (

        <div className="lg:hidden bg-[#111111] border-t border-[#D4AF37]/20">

          <div className="flex flex-col py-6 px-6 gap-5">

            {navLinks.map((link) => (

              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-lg ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>

            ))}

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-[#D4AF37] text-black text-center py-3 rounded-full font-semibold"
            >
              Get a Quote
            </Link>

          </div>

        </div>

      )}

    </header>
  );
}