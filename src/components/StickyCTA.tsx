import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag } from "lucide-react";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Don't show on the menu page since ordering is the primary focus there
  if (location.pathname === "/menu") return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-0 w-full z-40 px-4 md:hidden flex justify-center pointer-events-none"
        >
          <Link
            to="/menu"
            className="pointer-events-auto bg-pza-red text-white font-black uppercase tracking-widest text-lg px-8 py-4 rounded-full shadow-lg shadow-pza-red/40 flex items-center justify-center gap-3 w-full max-w-sm hover:scale-105 active:scale-95 transition-transform"
          >
            <ShoppingBag className="w-5 h-5" />
            Order Now
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
