"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function CulinaryHerb() {
  const herbs = [
    { 
      id: 1, name: "Mint", des: "Fresh aromatic herb", 
      detailDes: "Mentha is a genus of plants in the family Lamiaceae. Known for its high menthol content, it provides a unique cooling sensation and medicinal properties.",
      origin: "Mediterranean", usage: "Tea & Salads", light: "Partial Shade", img: "/images/CH/CH1.png" 
    },
    { 
      id: 2, name: "Basil", des: "Perfect for Italian dishes", 
      detailDes: "Commonly known as Saint Joseph's Wort, Basil is a culinary staple. It is a tender plant, used in cuisines worldwide, particularly in Italian pesto.",
      origin: "India/Asia", usage: "Pesto & Pizza", light: "Full Sun", img: "/images/CH/CH31.png" 
    },
    { 
      id: 3, name: "Rosemary", des: "Strong woody aroma", 
      detailDes: "Rosemary is a fragrant, evergreen herb. It is a member of the sage family and is widely used for its aromatic leaves in roasting and oils.",
      origin: "Mediterranean", usage: "Roasts & Oils", light: "Full Sun", img: "/images/CH/CH21.png" 
    },
    { 
      id: 4, name: "Cilantro", des: "Fresh citrus flavor", 
      detailDes: "Also known as Chinese Parsley, cilantro is essential in Mexican and Asian cooking. It belongs to the Apiaceae family and is entirely edible.",
      origin: "Southern Europe", usage: "Salsa & Curries", light: "Full Sun", img: "/images/CH/CH41.png" 
    },
  ];

  const [active, setActive] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isDetailOpen) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDetailOpen, active]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    }
  };
  const onTouchEnd = () => {
    if (isDetailOpen) {
      touchStartX.current = null;
      touchDeltaX.current = 0;
      return;
    }
    const threshold = 40;
    if (touchStartX.current !== null) {
      if (touchDeltaX.current < -threshold) next();
      else if (touchDeltaX.current > threshold) prev();
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  const next = () => setActive((p) => (p + 1) % herbs.length);
  const prev = () => setActive((p) => (p - 1 + herbs.length) % herbs.length);
  
  const currentHerb = herbs[active];

  return (
    <div className="fixed inset-0 w-full h-screen bg-black overflow-hidden font-sans select-none z-[9999]" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      
      <style jsx>{`
        @keyframes slideFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-content { animation: slideFadeUp 0.8s ease-out forwards; }
      `}</style>

      {/* HEADER - Adjusted padding for mobile */}
      <header className="absolute top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <h2 className="text-white text-lg md:text-2xl font-black tracking-[0.2em] md:tracking-[0.4em] uppercase">
            BAGISA
          </h2>
        </div>
        
        <Link href="/plantinfo" className="pointer-events-auto">
          <div className="flex items-center gap-2 md:gap-4 group cursor-pointer">
            <span className="text-white/50 uppercase font-bold text-[8px] md:text-[10px] tracking-[0.2em] md:tracking-[0.3em] group-hover:text-white transition-all">
              EXIT GALLERY
            </span>
            <div className="w-10 h-10 md:w-12 md:h-12 border border-white/20 text-white rounded-full flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:bg-white group-hover:text-black transition-all">
              <span className="text-xl md:text-2xl pb-1">×</span>
            </div>
          </div>
        </Link>
      </header>

      {/* BACKGROUND & CARDS */}
      {herbs.map((item, i) => {
        const step = (i - active + herbs.length) % herbs.length;
        const isActive = step === 0;

        return (
          <div
            key={item.id}
            className={`
              absolute transition-all duration-[1000ms] cubic-bezier(0.65, 0, 0.35, 1) bg-center bg-cover
              ${isActive 
                ? "top-0 left-0 w-full h-full z-0" 
                : "top-[70%] md:top-[62%] w-[120px] h-[180px] md:w-[190px] md:h-[280px] rounded-xl md:rounded-2xl shadow-2xl z-10"
              }
              ${!isActive && isDetailOpen ? "opacity-0 translate-x-[200px] pointer-events-none" : "opacity-100"}
            `}
            style={{
              backgroundImage: `url(${item.img})`,
              // Responsive transform logic
              transform: isActive 
                ? "scale(1)" 
                : `translateX(calc(${isActive ? '0' : '45vw'} + ${(step - 1) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 140 : 230)}px))`,
              filter: isActive ? (isDetailOpen ? "brightness(0.25) blur(15px)" : "brightness(0.6)") : "brightness(1)",
            }}
          >
            {!isDetailOpen && isActive && (
              <div className="absolute top-1/2 left-[8%] md:left-[10%] -translate-y-1/2 z-20 max-w-[85%] md:max-w-lg">
                <h1 className="text-[clamp(40px,12vw,95px)] font-black text-white uppercase leading-[0.85] animate-content">
                  {item.name}
                </h1>
                <p className="text-white/80 mt-4 md:mt-6 text-lg md:text-xl animate-content [animation-delay:150ms] leading-relaxed">
                  {item.des}
                </p>
                <button 
                  onClick={() => setIsDetailOpen(true)}
                  className="mt-8 md:mt-10 px-8 md:px-12 py-3 md:py-4 backdrop-blur-sm bg-white/10 text-white md:text-black md:bg-white border border-white/20 font-extrabold rounded-full animate-content [animation-delay:300ms] hover:scale-105 transition-all transform active:scale-95 shadow-xl"
                >
                  EXPLORE SPECIES
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* NAVIGATION BUTTONS - Smaller on mobile */}
      {!isDetailOpen && (
        <div className="absolute bottom-[5%] md:bottom-[10%] left-[8%] md:left-[10%] flex gap-4 md:gap-6 z-50">
          <button onClick={prev} className="w-12 h-12 md:w-16 md:h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all flex items-center justify-center text-2xl md:text-4xl pb-1">‹</button>
          <button onClick={next} className="w-12 h-12 md:w-16 md:h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all flex items-center justify-center text-2xl md:text-4xl pb-1">›</button>
        </div>
      )}

      {/* DETAIL OVERLAY */}
      {isDetailOpen && (
        <div className="absolute inset-0 z-50 p-6 md:p-12 text-white animate-content flex flex-col justify-between overflow-hidden">
          
          <div className="flex justify-between items-start w-full mt-20 md:mt-0 pointer-events-none">
            {/* Geographic Origin - Stacked on mobile */}
            <div className="p-6 md:p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-3xl w-full md:w-80 pointer-events-auto">
              <h3 className="text-green-400 font-bold uppercase text-[9px] md:text-[10px] tracking-[0.3em]">Geographic Origin</h3>
              <p className="text-xl md:text-2xl font-light mt-1 md:mt-2">{currentHerb.origin}</p>
            </div>

            {/* Culinary Usage - HIDDEN ON MOBILE */}
            <div className="hidden md:block p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 text-right pointer-events-auto">
              <h3 className="text-green-400 font-bold uppercase text-[10px] tracking-[0.3em]">Culinary Usage</h3>
              <p className="text-2xl font-light mt-2">{currentHerb.usage}</p>
            </div>
          </div>

          {/* Botanical Description - Adjusted size and font for mobile */}
          <div className="relative md:absolute md:bottom-[10%] md:right-[8%] p-6 md:p-10 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[30px] md:rounded-[40px] w-full md:w-[450px] pointer-events-auto">
            <h3 className="text-green-500 font-bold uppercase text-[10px] md:text-xs tracking-widest mb-3 md:mb-4">Botanical Description</h3>
            <p className="text-lg md:text-xl font-light leading-relaxed text-white/90 italic">
              "{currentHerb.detailDes}"
            </p>
            <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-white/10 flex justify-between items-center">
                <div>
                  <h3 className="text-green-500 font-bold uppercase text-[9px] md:text-[10px] tracking-widest">Growth Light</h3>
                  <p className="text-lg md:text-xl">{currentHerb.light}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-green-500/30 flex items-center justify-center text-green-500">
                  🌱
                </div>
            </div>
          </div>

          {/* Close Details Button */}
          <div className="md:absolute md:bottom-[10%] md:left-[8%] mt-8 md:mt-0 pointer-events-auto">
             <button 
                onClick={() => setIsDetailOpen(false)}
                className="group flex items-center gap-4 md:gap-6 text-white/50 hover:text-white transition-all"
             >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                   <span className="text-lg md:text-xl">✕</span>
                </div>
                <div className="flex flex-col items-start">
                   <span className="font-black uppercase tracking-[0.2em] text-[10px] md:text-xs">Close Details</span>
                   <span className="text-[8px] md:text-[10px] opacity-50 uppercase">Return to slider</span>
                </div>
             </button>
          </div>

          {/* Background Watermark - Reduced size for mobile */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-[0.03] md:opacity-[0.05]">
             <h2 className="text-[30vw] md:text-[22vw] font-black uppercase whitespace-nowrap tracking-tighter italic text-green-500">{currentHerb.name}</h2>
          </div>
        </div>
      )}
    </div>
  );
}