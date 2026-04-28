import { ArrowRight, MessageSquare } from "lucide-react";
import { useSEOTags } from "../hooks/useSEOTags";

export default function ContactPage() {
  useSEOTags("Contact Us | PZA PIE", "Have questions, complaints, or love letters? Hit up the PZA PIE team. We stand by our pizza 100%.");

  return (
    <div className="w-full pt-28 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16 border-b border-white/10 pb-8 text-center">
          <h1 className="font-display text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4">Holler At Us</h1>
          <p className="font-oswald text-xl text-white/60 tracking-wider uppercase">
            Questions? Complaints? Love letters? Drop 'em here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          
          {/* Contact Form */}
          <div className="bg-pza-charcoal p-8 md:p-12 border border-white/5 rounded-2xl shadow-xl">
            <h2 className="font-oswald text-3xl font-bold uppercase tracking-widest mb-8 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-pza-red" />
              Send a Message
            </h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-pza-dark border border-white/10 p-4 text-white focus:outline-none focus:border-pza-red transition-colors font-mono text-sm rounded-xl"
                />
              </div>
              
               <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">Email</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-pza-dark border border-white/10 p-4 text-white focus:outline-none focus:border-pza-red transition-colors font-mono text-sm rounded-xl"
                />
              </div>
              
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">What's up?</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full bg-pza-dark border border-white/10 p-4 text-white focus:outline-none focus:border-pza-red transition-colors font-mono text-sm resize-none rounded-xl"
                />
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-pza-red hover:bg-pza-red-hover text-white font-black uppercase tracking-widest text-sm py-4 rounded-full shadow-lg shadow-pza-red/40 flex items-center justify-center gap-2 transition-colors"
              >
                Fire It Off <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* FAQS */}
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-4xl font-black uppercase tracking-tighter mb-8 text-pza-red">The Basics (FAQ)</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-oswald text-xl uppercase tracking-widest mb-2">Do you deliver?</h4>
                  <p className="font-serif text-white/70 text-sm leading-relaxed">
                    Yes. If you live within a 3-mile radius of our stores, we'll run it to you. Otherwise, come pick it up or find us on the apps.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-oswald text-xl uppercase tracking-widest mb-2">Do you have gluten-free or vegan options?</h4>
                  <p className="font-serif text-white/70 text-sm leading-relaxed">
                    We have a killer cauliflower crust and vegan cheese available. Just look for the 'V' and 'GF' tags on the menu.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-oswald text-xl uppercase tracking-widest mb-2">My pizza arrived cold/wrong/late.</h4>
                  <p className="font-serif text-white/70 text-sm leading-relaxed">
                    No excuses. Fill out the form out to the left and we'll make it right immediately. We stand by our pies 100%.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-pza-dark p-6 border-l-4 border-pza-red rounded-r-2xl">
               <h4 className="font-oswald text-lg uppercase tracking-widest mb-2 text-pza-neon">Press & Cater Inquiries</h4>
               <p className="font-mono text-sm text-white/60">
                 Need 50 pies for an office party? Want to write about us?<br />Email: <a href="mailto:hello@pzapie.com" className="text-white hover:text-pza-neon transition-colors">hello@pzapie.com</a>
               </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
