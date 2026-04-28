import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Pizza } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: "Menu", path: "/menu" },
    { label: "About", path: "/about" },
    { label: "Locations", path: "/locations" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-pza-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" aria-label="Home">
            <Logo className="w-12 h-12 rounded-sm" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors ${
                  location.pathname === link.path ? "text-pza-neon" : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/menu"
              className="bg-pza-red hover:bg-pza-red-hover text-white font-bold uppercase tracking-widest text-xs px-6 py-2 rounded-full shadow-lg shadow-pza-red/40 transition-all hover:scale-105 active:scale-95"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-pza-dark border-b border-white/10"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-display uppercase tracking-wider ${
                    location.pathname === link.path ? "text-pza-neon" : "text-white hover:text-pza-neon"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 mt-2">
                <Link
                  to="/menu"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-pza-red text-white font-bold uppercase tracking-widest text-lg px-6 py-4 rounded-full"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
