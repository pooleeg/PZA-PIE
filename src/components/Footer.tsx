import { Link } from "react-router-dom";
import { Pizza, Instagram, Twitter, Facebook } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-pza-charcoal border-t border-white/10 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1 border-r border-white/10 pr-8 hidden md:block">
            <Link to="/" aria-label="Home" className="inline-block mb-6">
              <Logo className="w-20 h-20 rounded-md" />
            </Link>
            <p className="text-white/60 text-sm mb-6 leading-relaxed">
              Premium Ingredients. High Quality. No BS.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-pza-neon transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-pza-neon transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-pza-neon transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-oswald uppercase tracking-widest text-sm text-white/50 mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/menu" className="text-white hover:text-pza-neon font-bold uppercase text-xl transition-colors">Menu</Link></li>
              <li><Link to="/locations" className="text-white hover:text-pza-neon font-bold uppercase text-xl transition-colors">Locations</Link></li>
              <li><Link to="/about" className="text-white hover:text-pza-neon font-bold uppercase text-xl transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-oswald uppercase tracking-widest text-sm text-white/50 mb-6">Help area</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-white hover:text-pza-neon font-bold uppercase text-xl transition-colors">Contact</Link></li>
              <li><a href="#" className="text-white/80 hover:text-white font-medium text-sm transition-colors">FAQ</a></li>
              <li><a href="#" className="text-white/80 hover:text-white font-medium text-sm transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-oswald uppercase tracking-widest text-sm text-white/50 mb-6">Sign up & save</h4>
             <p className="text-white/80 text-sm mb-4">Join our list for 15% off your first pie.</p>
             <form className="flex flex-col gap-2 mt-4" onSubmit={(e) => e.preventDefault()}>
               <div className="flex space-x-2">
                 <input 
                   type="email" 
                   placeholder="you@email.com" 
                   className="flex-1 bg-pza-dark/50 border border-white/10 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-pza-red transition-colors text-white placeholder:text-white/40"
                 />
                 <button type="submit" className="bg-pza-red hover:bg-pza-red-hover text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors shadow-lg shadow-pza-red/40">
                   Get Deal
                 </button>
               </div>
             </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs font-mono">
          <p>© {new Date().getFullYear()} PZA PIE LLC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4">
            <span>STAY HUNGRY</span>
            <span>STAY FOOLISH</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
