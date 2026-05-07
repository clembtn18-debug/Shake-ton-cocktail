import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, Instagram, Twitter, GlassWater, Zap, Flame, Droplets } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data ---
interface Cocktail {
  id: string;
  name: string;
  tags: string[];
  image: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
}

const FEATURED_COCKTAILS: Cocktail[] = [
  {
    id: '1',
    name: 'Electric Sage',
    tags: ['Gin', 'Herbal', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Medium',
    description: 'A vibrant fusion of botanical gin and fresh sage with a citrus spark.'
  },
  {
    id: '2',
    name: 'Midnight Espresso',
    tags: ['Vodka', 'Coffee', 'Intense'],
    image: 'https://images.unsplash.com/photo-1545438102-799c3991ffb2?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Hard',
    description: 'Deep espresso notes balanced by a hint of dark cocoa and spice.'
  },
  {
    id: '3',
    name: 'Velvet Gold',
    tags: ['Bourbon', 'Saffron', 'Rich'],
    image: 'https://images.unsplash.com/photo-1560963689-02e82017fb3c?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Medium',
    description: 'Smooth bourbon met with the luxurious warmth of saffron and honey.'
  },
  {
    id: '4',
    name: 'Neon Paloma',
    tags: ['Tequila', 'Citrus', 'Spicy'],
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800',
    difficulty: 'Easy',
    description: 'A sharp, fizzy tequila classic with a zesty citrus-chili rim.'
  }
];

// --- Components ---

const CustomCursor = () => {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = React.useState(false);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{ 
        x: position.x - 12, 
        y: position.y - 12,
        scale: isPointer ? 2.5 : 1,
        backgroundColor: isPointer ? '#E0FF00' : 'transparent',
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
      className="fixed hidden md:block top-0 left-0 w-6 h-6 border-2 border-neon rounded-full pointer-events-none z-[999] mix-blend-difference"
    />
  );
};

const NoiseOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] contrast-150 brightness-150">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
  </div>
);

const Navbar = ({ activePage, setPage }: { activePage: string; setPage: (p: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference bg-transparent p-6 md:p-10 flex justify-between items-center">
      <div 
        className="cursor-pointer group"
        onClick={() => setPage('home')}
      >
        <span className="text-3xl md:text-4xl font-black font-display tracking-tighter text-white group-hover:text-neon transition-colors italic">
          NEON SHAKE
        </span>
      </div>

      <div className="hidden md:flex gap-12 items-center">
        {['Home', 'Collections', 'Techniques'].map((item) => (
          <button
            key={item}
            onClick={() => setPage(item.toLowerCase())}
            className={cn(
              "text-xs uppercase font-bold tracking-[0.2em] transition-all hover:text-neon relative overflow-hidden group",
              activePage === item.toLowerCase() ? "text-neon" : "text-white/60"
            )}
          >
            {item}
            <span className={cn(
              "absolute bottom-0 left-0 w-full h-[1px] bg-neon transform transition-transform duration-300",
              activePage === item.toLowerCase() ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            )} />
          </button>
        ))}
        <button className="bg-neon text-black px-6 py-2.5 font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors duration-300">
          Subscribe
        </button>
      </div>

      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
        <Menu size={32} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-[100] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="font-display font-black text-2xl italic">NS</span>
              <button onClick={() => setIsOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {['Home', 'Collections', 'Techniques'].map((item) => (
                <button
                  key={item}
                  onClick={() => { setPage(item.toLowerCase()); setIsOpen(false); }}
                  className="text-5xl font-display uppercase text-left tracking-tighter hover:text-neon"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-auto flex justify-between border-t border-white/10 pt-8 pb-4">
              <Instagram className="hover:text-neon cursor-pointer" />
              <Twitter className="hover:text-neon cursor-pointer" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0 overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }} 
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30 grayscale saturate-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
    </div>

    <div className="relative z-10 text-center max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="text-neon text-xs md:text-sm font-bold uppercase tracking-[0.4em] mb-4 block animate-pulse">
          Elevating The Craft
        </span>
        <h1 className="text-7xl md:text-[12rem] font-black leading-[0.8] mb-8 select-none">
          POUR <br />
          <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1.5px white' }}>PURE</span> <br />
          SHAKE
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center mt-12"
      >
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 brutalist-border flex items-center justify-center text-neon">
            <GlassWater size={20} />
          </div>
          <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 text-left">
            Premium <br /> Spirits
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 brutalist-border flex items-center justify-center text-neon">
            <Zap size={20} />
          </div>
          <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 text-left">
            Electric <br /> Botanicals
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 brutalist-border flex items-center justify-center text-neon">
            <Flame size={20} />
          </div>
          <p className="text-[10px] uppercase font-bold tracking-widest text-white/50 text-left">
            Crafted <br /> Heat
          </p>
        </div>
      </motion.div>
    </div>

    <div className="absolute bottom-10 left-10 hidden lg:block">
      <div className="flex gap-4 items-center">
        <div className="w-[1px] h-20 bg-white/20" />
        <span className="text-[10px] uppercase font-bold tracking-widest text-white/40 vertical-rl transform rotate-180">
          Scroll to explore
        </span>
      </div>
    </div>
  </section>
);

const BentoGrid = () => (
  <section className="px-6 md:px-10 py-32 bg-black">
    <div className="flex justify-between items-end mb-16">
      <div>
        <span className="text-neon text-[10px] font-bold uppercase tracking-widest mb-2 block">
          01 // The Lab
        </span>
        <h2 className="text-5xl md:text-7xl font-black">Featured <span className="italic font-normal">Mixes</span></h2>
      </div>
      <button className="hidden md:flex gap-4 items-center group text-white/60 hover:text-neon transition-colors">
        <span className="text-[10px] uppercase font-bold tracking-widest">See all recipes</span>
        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Tall Card */}
      <motion.div 
        whileHover={{ y: -10 }}
        className="md:col-span-2 md:row-span-2 group relative overflow-hidden aspect-[4/5] brutalist-border"
      >
        <img src={FEATURED_COCKTAILS[0].image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 p-8 w-full">
          <div className="flex gap-2 mb-4">
            {FEATURED_COCKTAILS[0].tags.map(tag => (
              <span key={tag} className="text-[8px] uppercase font-black px-2 py-1 bg-neon text-black">{tag}</span>
            ))}
          </div>
          <h3 className="text-4xl font-black mb-2">{FEATURED_COCKTAILS[0].name}</h3>
          <p className="text-xs text-white/60 max-w-xs">{FEATURED_COCKTAILS[0].description}</p>
        </div>
      </motion.div>

      {/* Grid items */}
      {FEATURED_COCKTAILS.slice(1).map((cocktail, i) => (
        <motion.div 
          key={cocktail.id}
          whileHover={{ y: -10 }}
          className={cn(
            "group relative overflow-hidden brutalist-border aspect-square",
            i === 0 ? "md:col-span-2" : "md:col-span-1"
          )}
        >
          <img src={cocktail.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
             <h3 className="text-2xl font-black">{cocktail.name}</h3>
             <span className="text-[10px] uppercase font-bold tracking-widest text-neon opacity-0 group-hover:opacity-100 transition-opacity">View Recipe</span>
          </div>
        </motion.div>
      ))}

      {/* Stats/Info card */}
      <div className="bg-neon/5 brutalist-border p-8 flex flex-col justify-between">
        <Droplets size={32} className="text-neon" />
        <div>
          <span className="text-4xl font-black block leading-none">99%</span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">Success Rate</span>
        </div>
        <p className="text-[10px] text-white/60 uppercase leading-relaxed font-semibold">
          Proven techniques from the world's most innovative bars.
        </p>
      </div>
    </div>
  </section>
);

const TechniquesSection = () => (
  <section className="bg-neon text-black px-6 md:px-10 py-32 overflow-hidden relative">
    <div className="absolute top-0 right-0 p-10 opacity-10">
       <span className="text-[20vw] font-black italic block leading-none select-none">CRAFT</span>
    </div>
    
    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div>
        <span className="text-[10px] font-black uppercase tracking-widest mb-4 block">
          02 // Methodology
        </span>
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 italic">THE ART OF <br />THE SHAKE</h2>
        <p className="text-sm md:text-base leading-relaxed mb-10 max-w-md font-medium">
          It is more than ice and liquid. It is thermal dynamics, aeration, and rhythm. Learn why the "Hard Shake" redefined Tokyo's cocktail scene and how to master it at home.
        </p>
        <button className="flex gap-4 items-center group border-2 border-black px-8 py-4 font-black uppercase text-xs tracking-widest hover:bg-black hover:text-neon transition-all">
          Explore Techniques
          <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-[3/4] bg-black brutalist-border overflow-hidden">
           <img src="https://images.unsplash.com/photo-1544145945-f904253d0c7e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" />
        </div>
        <div className="aspect-[3/4] bg-black brutalist-border mt-12 overflow-hidden">
           <img src="https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-80" />
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black border-t border-white/10 px-6 md:px-10 py-20">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20">
       <div className="md:col-span-2">
          <span className="text-5xl font-black font-display italic mb-6 block">NS</span>
          <p className="text-white/40 text-sm max-w-sm mb-8 leading-relaxed font-medium">
            NEON SHAKE is a curated platform dedicated to the architecture of cocktails. No fillers. No juice-heavy tropes. Only the pure vibration of liquid craft.
          </p>
          <div className="flex gap-6">
             <Instagram className="text-white/40 hover:text-neon cursor-pointer transition-colors" />
             <Twitter className="text-white/40 hover:text-neon cursor-pointer transition-colors" />
          </div>
       </div>

       <div>
          <h4 className="text-neon text-[10px] font-bold tracking-[0.2em] mb-6">EXPLORE</h4>
          <ul className="flex flex-col gap-4">
            {['Collections', 'Techniques', 'Barware', 'Spirits'].map(item => (
              <li key={item} className="text-sm font-bold text-white/60 hover:text-white cursor-pointer transition-colors uppercase tracking-widest">{item}</li>
            ))}
          </ul>
       </div>

       <div>
          <h4 className="text-neon text-[10px] font-bold tracking-[0.2em] mb-6">JOIN US</h4>
          <p className="text-xs text-white/40 mb-6 leading-relaxed">Weekly dosages of mixology secrets delivered directly to your inbox.</p>
          <div className="flex">
             <input type="email" placeholder="EMAIL" className="bg-transparent border-b border-white/20 py-2 text-xs w-full focus:outline-none focus:border-neon transition-colors" />
             <button className="text-neon ml-4 hover:scale-110 transition-transform"><ArrowRight /></button>
          </div>
       </div>
    </div>
    
    <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
       <span className="text-[8px] uppercase font-bold tracking-[0.3em] text-white/20">© 2024 NEON SHAKE MIXOLOGY. ALL RIGHTS RESERVED.</span>
       <div className="flex gap-8 text-[8px] uppercase font-black tracking-[0.2em] text-white/30">
          <span className="hover:text-neon cursor-pointer">Privacy Policy</span>
          <span className="hover:text-neon cursor-pointer">Terms of Service</span>
       </div>
    </div>
  </footer>
);

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="min-h-screen bg-black overflow-x-hidden selection:bg-neon selection:text-black scroll-smooth">
      <CustomCursor />
      <NoiseOverlay />
      <Navbar activePage={page} setPage={setPage} />
      
      <AnimatePresence mode="wait">
        {page === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <BentoGrid />
            <TechniquesSection />
          </motion.div>
        )}

        {page === 'collections' && (
          <motion.div
            key="collections"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="pt-40 px-10 min-h-screen"
          >
            <span className="text-neon text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Archives</span>
            <h2 className="text-8xl font-black mb-20 italic">COLLECTIONS</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-20">
               {/* Collection Cards */}
               {[
                 { name: 'Brutalist Gin', count: 12, img: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&q=80&w=800' },
                 { name: 'Nightshade Agave', count: 8, img: 'https://images.unsplash.com/photo-1516535750141-6e2f85441099?auto=format&fit=crop&q=80&w=800' },
                 { name: 'Cold Press Coffee', count: 15, img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800' }
               ].map((coll, idx) => (
                 <motion.div 
                    key={coll.name} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: idx * 0.1 }}
                    className="group cursor-pointer"
                  >
                    <div className="aspect-[4/5] brutalist-border overflow-hidden mb-6 relative">
                       <img src={coll.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                       <div className="absolute top-4 right-4 bg-black px-3 py-1 brutalist-border">
                          <span className="text-[10px] font-black">{coll.count} PIECES</span>
                       </div>
                    </div>
                    <h3 className="text-2xl font-black group-hover:text-neon transition-colors">{coll.name}</h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">Explore Archive</span>
                 </motion.div>
               ))}
            </div>
          </motion.div>
        )}

        {page === 'techniques' && (
          <motion.div
            key="techniques"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="pt-40 px-10 min-h-screen"
          >
            <h2 className="text-8xl font-black mb-20 italic">TECHNIQUES</h2>
            <div className="max-w-4xl space-y-20 pb-32">
               {[
                 { title: 'The Hard Shake', time: '08:42', desc: 'Mastering the Japanese triple-shake method for superior aeration.' },
                 { title: 'Clarity & Ice', time: '12:15', desc: 'The science of directional freezing and carving crystal clear ice blocks.' },
                 { title: 'Fat Washing 101', time: '15:30', desc: 'Infusing spirits with savory fats for velvety textures and complex notes.' }
               ].map((item, idx) => (
                 <motion.div 
                    key={item.title} 
                    initial={{ opacity: 0, y: 30 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: idx * 0.1 }}
                    className="flex flex-col md:flex-row gap-8 items-start group cursor-pointer"
                  >
                    <div className="w-full md:w-80 aspect-video bg-white/5 brutalist-border flex items-center justify-center relative overflow-hidden">
                       <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-neon group-hover:text-black transition-all">
                          <Droplets size={20} />
                       </div>
                       <div className="absolute bottom-4 right-4 text-[10px] font-black">{item.time}</div>
                    </div>
                    <div className="flex-1">
                       <h3 className="text-3xl font-black mb-4 group-hover:text-neon transition-colors">{item.title}</h3>
                       <p className="text-white/60 mb-6 font-medium">{item.desc}</p>
                       <button className="text-[10px] uppercase font-black tracking-widest flex gap-2 items-center text-neon">
                          Watch Masterclass <ArrowRight size={12} />
                       </button>
                    </div>
                 </motion.div>
               ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
