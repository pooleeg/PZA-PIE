import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSEOTags } from "../hooks/useSEOTags";

export default function LocationsPage() {
  useSEOTags("Locations | PZA PIE | Pizza Near Me", "Find the closest PZA PIE location. Dine-in, takeout, and fast delivery available across our metro locations.");

  const locations = [
    {
      id: 1,
      name: "Downtown / The Original",
      address: "124 Firehouse Ave, Metro Core, 90210",
      phone: "(555) 019-2831",
      hours: "Sun-Wed: 11AM - 11PM\nThu-Sat: 11AM - 3AM",
      status: "open",
    },
    {
      id: 2,
      name: "Eastside Arts District",
      address: "789 Neon Blvd, Eastside, 90212",
      phone: "(555) 019-5552",
      hours: "Everyday: 11AM - Midnight",
      status: "open",
    },
    {
      id: 3,
      name: "Westend Station",
      address: "400 Terminal Way, Westend, 90215",
      phone: "Coming Soon",
      hours: "Opening Fall 2026",
      status: "opening_soon",
    }
  ];

  return (
    <div className="w-full pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16 border-b border-white/10 pb-8 text-center md:text-left">
          <h1 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Locations</h1>
          <p className="font-oswald text-xl text-white/60 tracking-wider uppercase">
            Find your nearest pie dealer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* LOCATIONS LIST */}
          <div className="space-y-8">
            {locations.map((loc) => (
              <div 
                key={loc.id} 
                className={`p-8 border rounded-2xl shadow-lg ${loc.status === 'open' ? 'bg-pza-charcoal border-white/10 hover:border-pza-red/50' : 'bg-pza-dark border-white/5 opacity-70'} transition-colors relative overflow-hidden`}
              >
                {loc.status === 'opening_soon' && (
                  <div className="absolute top-4 right-4 bg-pza-neon text-pza-dark font-mono text-xs font-bold px-3 py-1 uppercase tracking-widest rounded-full">
                    Coming Soon
                  </div>
                )}
                
                <h2 className="font-oswald text-3xl uppercase tracking-widest mb-4 font-bold">{loc.name}</h2>
                
                <div className="space-y-4 font-mono text-sm mb-8 text-white/70">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-pza-red shrink-0" />
                    <p>{loc.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-pza-red shrink-0" />
                    <p>{loc.phone}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-pza-red shrink-0" />
                    <p className="whitespace-pre-line">{loc.hours}</p>
                  </div>
                </div>
                
                {loc.status === 'open' ? (
                  <Link 
                    to="/menu" 
                    className="group inline-flex items-center gap-2 text-pza-neon font-bold uppercase tracking-widest text-sm hover:text-white transition-colors"
                  >
                    Order from here <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <span className="inline-block text-white/40 font-bold uppercase tracking-widest text-sm">
                    Keep your eyes peeled
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* MAP */}
          <div className="h-[500px] lg:h-auto bg-pza-charcoal border border-white/10 relative flex items-center justify-center overflow-hidden rounded-2xl">
            <iframe 
              width="100%" 
              height="100%" 
              style={{ minHeight: '500px', filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }}
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://www.openstreetmap.org/export/embed.html?bbox=-118.52%QA34.02%2C-118.22%2C34.12&amp;layer=mapnik&amp;marker=34.07%2C-118.37"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
}
