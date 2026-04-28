import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Star, Clock, Flame, ShieldCheck, Heart } from "lucide-react";
import { menuData } from "../data/menuData";
import { useSEOTags } from "../hooks/useSEOTags";

export default function HomePage() {
  useSEOTags("PZA PIE | Fast Delivery Pizza Near Me | Best Pizza", "Order bold, modern, premium fast-casual pizza from PZA PIE. 90-second bake time, hot and fresh. Order online for fast delivery or pickup.");

  const featuredPizzas = menuData[0].items.slice(0, 3); // Grab 3 classic pizzas

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000)' }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-pza-dark via-pza-dark/90 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-pza-dark via-transparent to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pt-12 pb-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-[15vw] sm:text-8xl md:text-9xl leading-[0.85] tracking-tighter text-white mb-6 uppercase">
                Zero<br /><span className="text-pza-red">Fluff.</span><br />Just Pie.
              </h1>
              <p className="font-oswald text-xl sm:text-2xl text-white/80 mb-10 tracking-wide uppercase">
                Premium Ingredients. High Quality. No BS.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/menu" 
                  className="bg-pza-red hover:bg-pza-red-hover text-white font-black uppercase tracking-widest text-sm px-10 py-4 rounded-full shadow-lg shadow-pza-red/40 flex items-center justify-center gap-3 transition-all hover:scale-105"
                >
                  Order Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/menu" 
                  className="bg-transparent border border-white/20 hover:border-white text-white font-black uppercase tracking-widest text-sm px-10 py-4 rounded-full flex items-center justify-center transition-colors"
                >
                  View Menu
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-pza-charcoal py-8 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
            <div className="flex items-center gap-2">
              <div className="flex text-pza-neon">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="font-mono text-sm tracking-widest uppercase">4.9/5 Over 2,000 Reviews</span>
            </div>
            
            <div className="flex overflow-hidden relative w-full md:w-1/2">
              <motion.div 
                animate={{ x: ["0%", "-100%"] }}
                transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                className="flex whitespace-nowrap"
              >
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex gap-8 px-4 items-center">
                    <span className="font-oswald text-white/50 tracking-widest uppercase shrink-0">"Best crust in town"</span>
                    <span className="text-pza-red shrink-0">•</span>
                    <span className="font-oswald text-white/50 tracking-widest uppercase shrink-0">"Criminally fast delivery"</span>
                    <span className="text-pza-red shrink-0">•</span>
                    <span className="font-oswald text-white/50 tracking-widest uppercase shrink-0">"I crave it daily"</span>
                    <span className="text-pza-red shrink-0">•</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PZA PIE */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-4">The Formula</h2>
          <p className="font-mono text-white/60 tracking-widest uppercase text-sm">Pizza Without Compromise</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[{
            icon: Heart,
            title: "Home-Cooked",
            desc: "Experience the comforting warmth and care of a family kitchen. We emphasize uncompromising QUALITY in every handcrafted, home-style bite."
          }, {
            icon: ShieldCheck,
            title: "Zero Trash",
            desc: "Imported tomatoes, freshly-shredded mozzarella, and 72-hour dough fermentation. No preservatives, no garbage."
          }, {
            icon: Clock,
            title: "Attention to Detail",
            desc: "Every pie is crafted with precision, ensuring each bite delivers the perfect balance of texture and flavor."
          }].map((feature, i) => (
            <div key={i} className="bg-pza-charcoal p-8 border border-white/5 rounded-2xl hover:border-pza-red/50 hover:-translate-y-2 transition-all duration-300">
              <feature.icon className="w-12 h-12 text-pza-neon mb-6" />
              <h3 className="font-oswald text-2xl uppercase tracking-widest mb-3">{feature.title}</h3>
              <p className="text-white/70 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PIZZAS */}
      <section className="bg-pza-charcoal py-24 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-4">Heavy Hitters</h2>
              <p className="font-mono text-white/60 tracking-widest uppercase text-sm">Our most loved pies</p>
            </div>
            <Link to="/menu" className="group font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:text-pza-neon transition-colors">
              See Full Menu <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza) => (
              <div key={pizza.id} className="group bg-pza-dark border border-white/5 overflow-hidden rounded-xl hover:border-pza-red/50 transition-all cursor-pointer">
                <div className="h-64 overflow-hidden">
                  <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-oswald text-2xl uppercase tracking-wider font-bold">{pizza.name}</h3>
                    <span className="font-mono text-white text-xs">${pizza.price}</span>
                  </div>
                  <p className="text-white/60 text-[11px] mb-6 h-12">{pizza.desc}</p>
                  <Link to="/menu" className="block w-full text-center bg-pza-charcoal border border-white/5 group-hover:bg-pza-red text-white uppercase tracking-widest text-sm font-black py-3 rounded-full transition-colors">
                    Add to Order
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIMITED TIME HERO */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-pza-red overflow-hidden flex flex-col md:flex-row items-center rounded-2xl">
            {/* Texture/Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '16px 16px' }} />
            
            <div className="relative z-10 w-full md:w-1/2 p-12 md:p-20 text-white">
              <span className="inline-block bg-pza-dark/50 border border-white/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 mb-6 rounded-full">
                Limited Time Drop
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-pza-dark">The Hot Honey Threat</h2>
              <p className="font-medium text-pza-dark/80 text-lg mb-8 max-w-md">
                Spicy double-cup pepperoni, jalapeños, and a ridiculous amount of Mike's Hot Honey. Only around until Friday.
              </p>
              <Link to="/menu" className="inline-block bg-white text-black font-black uppercase tracking-widest px-10 py-4 shadow-xl hover:bg-pza-dark hover:text-white rounded-full transition-colors">
                Feed Me Now
              </Link>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-full min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=1000" 
                alt="Hot Honey Pepperoni Pizza" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-pza-charcoal py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-16">The Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[28%] left-[16.6%] right-[16.6%] h-[2px] bg-white/10 z-0" />
            
            {[
              { step: "01", title: "Pick Your Poison", desc: "Build it or choose a classic." },
              { step: "02", title: "Home-Cooked Warmth", desc: "Baked with care to bring you that comforting family kitchen feel." },
              { step: "03", title: "Face Plant", desc: "Eat it hot. Don't burn your mouth." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 bg-pza-dark border-2 border-pza-red rounded-full flex items-center justify-center font-display text-3xl mb-6 shadow-[0_0_15px_rgba(230,26,26,0.5)]">
                  {item.step}
                </div>
                <h3 className="font-oswald text-2xl uppercase tracking-widest mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm max-w-[200px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
