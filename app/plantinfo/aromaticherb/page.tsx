"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function AromaticHerb() {
  const herbs = [
    { 
      id: 1, name: "Lavender", des: "Floral & Calming scent", 
      detailDes: "Lavender is a heavily aromatic shrub from the Lamiaceae family. It is world-renowned for its essential oils used in aromatherapy to reduce anxiety and improve sleep quality.",
      origin: "Mediterranean", usage: "Oils & Fragrance", light: "Full Sun", img: "/images/AH/AH11.png" 
    },
    { 
      id: 2, name: "Jasmine", des: "Sweet & Exotic aroma", 
      detailDes: "Jasmine is a genus of shrubs and vines in the olive family. Known as the 'Queen of the Night', its flowers release their intense fragrance after the sun sets.",
      origin: "Tropical Asia", usage: "Tea & Perfumery", light: "Full Sun / Partial Shade", img: "/images/AH/AH12.png" 
    },
    { 
      id: 3, name: "Thyme", des: "Earthy & Herbal notes", 
      detailDes: "Thyme is a delicate-looking herb with a powerhouse aroma. Beyond cooking, it contains thymol, a powerful antiseptic used for centuries in traditional medicine.",
      origin: "Southern Europe", usage: "Culinary & Medicinal", light: "Full Sun", img: "/images/AH/AH13.png" 
    },
    { 
      id: 4, name: "Eucalyptus", des: "Cool & Refreshing mint", 
      detailDes: "Native to Australia, Eucalyptus leaves are famous for their cineole oil. The scent is sharp and medicinal, often used to clear airways and refresh living spaces.",
      origin: "Australia", usage: "Spa & Respiratory", light: "Full Sun", img: "/images/AH/AH14.png" 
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

      {/* HEADER */}
      <header className="absolute top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-[110] pointer-events-none">
        <div className="pointer-events-auto">
          <h2 className="text-white text-lg md:text-2xl font-black tracking-[0.2em] md:tracking-[0.4em] uppercase">
            BAGISA
          </h2>
        </div>
        
        <Link href="/plantinfo" className="pointer-events-auto">
          <div className="flex items-center gap-3 md:gap-4 group cursor-pointer">
            <span className="text-white/50 uppercase font-bold text-[8px] md:text-[10px] tracking-[0.3em] group-hover:text-[#c084fc] transition-all">
              EXIT GALLERY
            </span>
            <div className="w-10 h-10 md:w-12 md:h-12 border border-white/20 text-white rounded-full flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:border-[#c084fc] group-hover:text-[#c084fc] transition-all">
              <span className="text-xl md:text-2xl pb-1">×</span>
            </div>
          </div>
        </Link>
      </header>

      {/* BACKGROUND & CARDS - Kept your original logic */}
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
                : "top-[65%] md:top-[62%] w-[140px] md:w-[190px] h-[200px] md:h-[280px] rounded-2xl shadow-2xl z-10"
              }
              ${!isActive && isDetailOpen ? "opacity-0 translate-x-[200px] pointer-events-none" : "opacity-100"}
            `}
            style={{
              backgroundImage: `url(${item.img})`,
              transform: isActive 
                ? "scale(1)" 
                : `translateX(calc(55vw + ${(step - 1) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 230)}px))`,
              filter: isActive ? (isDetailOpen ? "brightness(0.2) blur(20px)" : "brightness(0.6)") : "brightness(1)",
            }}
          >
            {!isDetailOpen && isActive && (
              <div className="absolute top-1/2 left-[8%] md:left-[10%] -translate-y-1/2 z-20 max-w-[85%] md:max-w-lg">
                <h1 className="text-[clamp(40px,10vw,95px)] font-black text-white uppercase leading-[0.85] animate-content">
                  {item.name}
                </h1>
                <p className="text-white/80 mt-4 md:mt-6 text-lg md:text-xl animate-content [animation-delay:150ms] leading-relaxed">
                  {item.des}
                </p>
                <button 
                  onClick={() => setIsDetailOpen(true)}
                  className="mt-8 md:mt-10 px-10 md:px-12 py-3 md:py-4 border border-white/30 backdrop-blur-md bg-white/10 text-white font-extrabold rounded-full animate-content [animation-delay:300ms] hover:bg-[#c084fc] hover:border-[#c084fc] transition-all transform active:scale-95 shadow-xl"
                >
                  EXPLORE SCENT
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* NAVIGATION - Slightly smaller on mobile */}
      {!isDetailOpen && (
        <div className="absolute bottom-[8%] md:bottom-[10%] left-[8%] md:left-[10%] flex gap-4 md:gap-6 z-50">
          <button onClick={prev} className="w-14 h-14 md:w-16 md:h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:border-[#c084fc] hover:text-[#c084fc] transition-all flex items-center justify-center text-3xl md:text-4xl pb-1">‹</button>
          <button onClick={next} className="w-14 h-14 md:w-16 md:h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:border-[#c084fc] hover:text-[#c084fc] transition-all flex items-center justify-center text-3xl md:text-4xl pb-1">›</button>
        </div>
      )}

      {/* DETAIL OVERLAY */}
      {isDetailOpen && (
        <div className="absolute inset-0 z-[100] p-6 md:p-12 text-white animate-content overflow-y-auto md:overflow-hidden">
          
          <div className="flex flex-col md:flex-row justify-between items-start w-full mt-20 md:mt-0 gap-6">
            {/* Geographic Origin */}
            <div className="p-6 md:p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-3xl w-full md:w-80">
              <h3 className="text-[#c084fc] font-bold uppercase text-[9px] md:text-[10px] tracking-[0.3em]">Geographic Origin</h3>
              <p className="text-xl md:text-2xl font-light mt-1 md:mt-2">{currentHerb.origin}</p>
            </div>

            {/* Aromatic Usage - HIDDEN ON MOBILE */}
            <div className="hidden md:block p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 text-right">
              <h3 className="text-[#c084fc] font-bold uppercase text-[10px] tracking-[0.3em]">Aromatic Usage</h3>
              <p className="text-2xl font-light mt-2">{currentHerb.usage}</p>
            </div>
          </div>

          {/* Essence Profile Card */}
          <div className="relative md:absolute bottom-10 md:bottom-[10%] right-0 md:right-[8%] mt-10 md:mt-0 p-8 md:p-10 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-[35px] md:rounded-[40px] w-full md:w-[450px]">
            <h3 className="text-[#c084fc] font-bold uppercase text-[10px] md:text-xs tracking-widest mb-4">Essence Profile</h3>
            <p className="text-lg md:text-xl font-light leading-relaxed text-white/90 italic">
              "{currentHerb.detailDes}"
            </p>
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                <div>
                  <h3 className="text-[#c084fc] font-bold uppercase text-[9px] md:text-[10px] tracking-widest">Growth Requirement</h3>
                  <p className="text-lg md:text-xl">{currentHerb.light}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#c084fc]/30 flex items-center justify-center text-[#c084fc] text-xl">
                  ✨
                </div>
            </div>
          </div>

          {/* Close Profile Button */}
          <div className="relative md:absolute bottom-10 md:bottom-[10%] left-0 md:left-[8%] mt-8 md:mt-0">
             <button 
                onClick={() => setIsDetailOpen(false)}
                className="group flex items-center gap-4 md:gap-6 text-white/50 hover:text-white transition-all"
             >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-[#c084fc] group-hover:text-[#c084fc] transition-all">
                   <span className="text-lg md:text-xl">✕</span>
                </div>
                <div className="flex flex-col items-start">
                   <span className="font-black uppercase tracking-[0.2em] text-[10px] md:text-xs">Close Profile</span>
                   <span className="text-[8px] md:text-[10px] opacity-50 uppercase">Return to gallery</span>
                </div>
             </button>
          </div>

          {/* Background Watermark */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-[0.02] md:opacity-[0.05] z-0">
             <h2 className="text-[30vw] md:text-[22vw] font-black uppercase whitespace-nowrap tracking-tighter italic text-[#c084fc]">{currentHerb.name}</h2>
          </div>
        </div>
      )}
    </div>
  );
}