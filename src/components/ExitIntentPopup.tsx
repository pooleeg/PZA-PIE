import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

export default function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        // Save to session storage so we don't annoy them if they close and reopen tab
        sessionStorage.setItem("pza_exit_intent_shown", "true");
      }
    };

    // Check if we've shown it this session
    const isShownSession = sessionStorage.getItem("pza_exit_intent_shown");
    if (isShownSession) {
      setHasShown(true);
    } else {
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    // Fallback for mobile: show after 30 seconds if not already shown
    const timer = setTimeout(() => {
      if (!hasShown && !sessionStorage.getItem("pza_exit_intent_shown")) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("pza_exit_intent_shown", "true");
      }
    }, 30000);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasShown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-pza-charcoal border inline-flex flex-col border-white/10 w-full max-w-lg overflow-hidden transform rounded-2xl shadow-2xl"
          >
            {/* Split Layout Pop-up */}
            <div className="flex flex-col sm:flex-row">
              <div 
                className="w-full sm:w-2/5 h-48 sm:h-auto bg-cover bg-center"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800)' }}
              />
              <div className="p-8 sm:p-10 w-full sm:w-3/5 text-center sm:text-left flex flex-col justify-center">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <h3 className="font-display text-4xl font-black uppercase text-white mb-2 leading-none">Wait up!</h3>
                <p className="text-white/70 mb-6 text-sm">
                  Don't leave hungry. Take <span className="text-pza-red font-bold">15% OFF</span> your first pie today.
                </p>
                <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setIsOpen(false); }}>
                  <input
                    type="email"
                    placeholder="ENTER EMAIL"
                    required
                    className="w-full bg-black/50 border border-white/20 text-white placeholder:text-white/50 px-4 py-3 text-sm focus:outline-none focus:border-pza-red font-mono rounded-full"
                  />
                  <button type="submit" className="w-full bg-pza-red hover:bg-pza-red-hover text-white font-black uppercase tracking-widest py-3 text-sm transition-colors rounded-full shadow-lg shadow-pza-red/40">
                    Claim Discount
                  </button>
                </form>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="mt-4 text-xs font-mono text-white/40 hover:text-white uppercase tracking-wider"
                >
                  No thanks, I'll pass
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
