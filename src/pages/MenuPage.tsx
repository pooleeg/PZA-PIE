import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Check, Search, Filter } from "lucide-react";
import { menuData } from "../data/menuData";
import { useSEOTags } from "../hooks/useSEOTags";

export default function MenuPage() {
  useSEOTags("Menu | PZA PIE | Order Best Pizza Online", "Craving the best pizza? Browse our menu of classic and specialty pies, garlic knots, and fire wings. Get it hot and fast.");

  const [activeCategory, setActiveCategory] = useState("All");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");

  const handleAdd = (id: string) => {
    setAddedItems({ ...addedItems, [id]: true });
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const categories = ["All", ...menuData.map(c => c.category)];

  const filteredData = menuData.map(category => {
    return {
      ...category,
      items: category.items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    };
  }).filter(category => category.items.length > 0);

  return (
    <div className="w-full pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-12 border-b border-white/10 pb-8">
          <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tighter mb-4">The Menu</h1>
          <p className="font-oswald text-xl text-white/60 tracking-wider uppercase mb-8">
            Simple, Authentic, Delicious.
          </p>
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-none">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-6 py-2 rounded-full border border-white/20 font-bold uppercase tracking-widest text-sm transition-all ${
                    activeCategory === cat 
                      ? "bg-white text-pza-dark" 
                      : "bg-transparent text-white hover:border-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            {/* Search */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="text" 
                placeholder="SEARCH PIES..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-pza-charcoal border border-white/10 pl-10 pr-4 py-2 font-mono text-sm placeholder:text-white/40 focus:outline-none focus:border-pza-red transition-colors rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="space-y-20">
          {filteredData.map((category) => {
            if (activeCategory !== "All" && activeCategory !== category.category) return null;
            
            return (
              <div key={category.category}>
                <h2 className="font-display text-4xl uppercase tracking-tight mb-8 text-pza-neon border-l-4 border-pza-neon pl-4">
                  {category.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.items.map((item) => (
                    <div key={item.id} className="group bg-pza-charcoal border border-white/5 hover:border-white/20 transition-all flex flex-col h-full rounded-xl overflow-hidden shadow-xl">
                      <div className="h-64 overflow-hidden relative">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                        />
                        {/* Hot Badge for specific items */}
                        {item.name.toLowerCase().includes("fire") || item.name.toLowerCase().includes("hot") || item.name.toLowerCase().includes("sweats") ? (
                          <div className="absolute top-4 right-4 bg-pza-red text-white font-mono text-xs font-bold px-2 py-1 uppercase tracking-widest">
                            🔥 Spicy
                          </div>
                        ) : null}
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-oswald text-2xl uppercase tracking-wider font-bold">{item.name}</h3>
                          <span className="font-mono text-white text-sm">${item.price}</span>
                        </div>
                        <p className="text-white/60 text-sm mb-6 flex-grow">{item.desc}</p>
                        
                        <button 
                          onClick={() => handleAdd(item.id)}
                          disabled={addedItems[item.id]}
                          className={`w-full font-bold uppercase tracking-widest text-sm py-4 rounded-full flex items-center justify-center gap-2 transition-all ${
                            addedItems[item.id] 
                              ? "bg-white text-pza-dark" 
                              : "bg-pza-red hover:bg-pza-red-hover text-white shadow-lg shadow-pza-red/20"
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            {addedItems[item.id] ? (
                              <motion.div
                                key="added"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="flex items-center gap-2"
                              >
                                <Check className="w-5 h-5" /> Added
                              </motion.div>
                            ) : (
                              <motion.div
                                key="add"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="flex items-center gap-2"
                              >
                                <Plus className="w-5 h-5" /> Add to Order
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
          
          {filteredData.length === 0 && (
            <div className="text-center py-20">
              <p className="font-oswald text-2xl text-white/40 uppercase tracking-widest">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
