import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useSEOTags } from "../hooks/useSEOTags";

export default function AboutPage() {
  useSEOTags("Our Story | PZA PIE", "Learn about PZA PIE's mission to serve 100% BS-free pizza. Premium imported ingredients, crafted right.");

  return (
    <div className="w-full pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Our Story</h1>
            <p className="font-mono text-pza-neon tracking-widest uppercase text-sm font-bold">100% BS-Free Pizza Since 2024</p>
          </motion.div>
        </div>

        {/* Story Section 1: Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 relative inline-block">
              <span className="relative z-10">We Got Sick of Bad Pizza</span>
              <div className="absolute bottom-2 left-0 w-full h-3 bg-pza-red/40 z-0 -rotate-1" />
            </h2>
            <div className="space-y-4 font-serif text-lg text-white/80 leading-relaxed">
              <p>
                It shouldn't be this hard. You want a pizza that isn't a greasy disk of sadness, and you don't want to wait 45 minutes for it to arrive cold.
              </p>
              <p>
                That's why we built PZA PIE. We spent a year developing a dough that proofs slowly for 48 hours to develop insane flavor, but cooks in exactly 90 seconds in our 900-degree custom ovens. 
              </p>
              <p>
                The result? A charred, blistered crust with premium ingredients that hits your hands faster than you can say "extra pepperoni."
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 h-[400px] md:h-[600px]">
            <img 
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=1200" 
              alt="Making Pizza Dough" 
              className="w-full h-full object-cover grayscale inline-block border-4 border-pza-charcoal pointer-events-none"
            />
          </div>
        </section>

        {/* Ingredients Bento Box */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">The Holy Trinity</h2>
            <p className="font-mono text-white/60 tracking-widest uppercase text-sm">Our ingredients don't lie</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-pza-charcoal p-8 border border-white/5 relative overflow-hidden group rounded-2xl shadow-xl">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity font-display text-[12rem] text-white pointer-events-none">1</div>
              <h3 className="font-oswald text-3xl uppercase tracking-widest mb-4 text-pza-red font-bold">The Flour</h3>
              <p className="text-white/70 relative z-10 font-serif leading-relaxed">
                Imported '00' flour directly from Naples. Ground impossibly fine for an airy, chewy crust that doesn't feel like eating a brick.
              </p>
            </div>
            
            <div className="bg-pza-charcoal p-8 border border-white/5 relative overflow-hidden group rounded-2xl shadow-xl">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity font-display text-[12rem] text-white pointer-events-none">2</div>
              <h3 className="font-oswald text-3xl uppercase tracking-widest mb-4 text-pza-red font-bold">The Sauce</h3>
              <p className="text-white/70 relative z-10 font-serif leading-relaxed">
                San Marzano tomatoes, crushed by hand. A little sea salt, fresh garlic, and basil. NEVER cooked before it hits the pizza.
              </p>
            </div>
            
            <div className="bg-pza-charcoal p-8 border border-white/5 relative overflow-hidden group rounded-2xl shadow-xl">
              <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:opacity-20 transition-opacity font-display text-[12rem] text-white pointer-events-none">3</div>
              <h3 className="font-oswald text-3xl uppercase tracking-widest mb-4 text-pza-red font-bold">The Cheese</h3>
              <p className="text-white/70 relative z-10 font-serif leading-relaxed">
                Fior di Latte mozzarella, pulled fresh. It melts perfectly, stretches forever, and doesn't turn into a plastic puddle.
              </p>
            </div>
          </div>
        </section>

        {/* Full width image + CTA */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden border-y border-white/10">
           <div 
            className="absolute inset-0 z-0 bg-cover bg-fixed bg-center blur-[2px] scale-105"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&q=80&w=2000)' }}
          />
          <div className="absolute inset-0 z-10 bg-black/60" />
          
          <div className="relative z-20 text-center max-w-3xl px-4">
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Enough Talk.<br/>Let's Eat.</h2>
            <Link 
              to="/menu"
              className="inline-block bg-pza-red text-white hover:bg-pza-red-hover font-black uppercase tracking-widest text-lg px-10 py-4 transition-colors rounded-full shadow-lg shadow-pza-red/40"
            >
              Order Now
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
