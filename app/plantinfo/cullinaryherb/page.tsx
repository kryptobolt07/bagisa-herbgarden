"use client";

import { useState } from "react";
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

  const next = () => setActive((p) => (p + 1) % herbs.length);
  const prev = () => setActive((p) => (p - 1 + herbs.length) % herbs.length);
  
  const currentHerb = herbs[active];

  return (
    // fixed inset-0 ensures this covers the entire screen, hiding the layout navbar
    <div className="fixed inset-0 w-full h-screen bg-black overflow-hidden font-sans select-none z-[9999]">
      
      <style jsx>{`
        @keyframes slideFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-content { animation: slideFadeUp 0.8s ease-out forwards; }
      `}</style>

      {/* INDEPENDENT HEADER (Replaces Layout Navbar) */}
      <header className="absolute top-0 left-0 w-full p-10 flex justify-between items-center z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <h2 className="text-white text-2xl font-black tracking-[0.4em] uppercase">
            BAGISA
          </h2>
        </div>
        
        <Link href="/plantinfo" className="pointer-events-auto">
          <div className="flex items-center gap-4 group cursor-pointer">
            <span className="text-white/50 uppercase font-bold text-[10px] tracking-[0.3em] group-hover:text-white transition-all">
              EXIT GALLERY
            </span>
            <div className="w-12 h-12 border border-white/20 text-white rounded-full flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:bg-white group-hover:text-black transition-all">
              <span className="text-2xl pb-1">×</span>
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
                : "top-[62%] w-[190px] h-[280px] rounded-2xl shadow-2xl z-10"
              }
              ${!isActive && isDetailOpen ? "opacity-0 translate-x-[200px] pointer-events-none" : "opacity-100"}
            `}
            style={{
              backgroundImage: `url(${item.img})`,
              transform: isActive 
                ? "scale(1)" 
                : `translateX(calc(55vw + ${(step - 1) * 230}px))`,
              filter: isActive ? (isDetailOpen ? "brightness(0.25) blur(15px)" : "brightness(0.6)") : "brightness(1)",
            }}
          >
            {/* FRONT PAGE CONTENT */}
            {!isDetailOpen && isActive && (
              <div className="absolute top-1/2 left-[10%] -translate-y-1/2 z-20 max-w-lg">
                <h1 className="text-[clamp(50px,9vw,95px)] font-black text-white uppercase leading-[0.85] animate-content">
                  {item.name}
                </h1>
                <p className="text-white/80 mt-6 text-xl animate-content [animation-delay:150ms] leading-relaxed">
                  {item.des}
                </p>
                <button 
                  onClick={() => setIsDetailOpen(true)}
                  className="mt-10 px-12 py-4 backdrop-blur-sm bg-transparent text-black font-extrabold rounded-full animate-content [animation-delay:300ms] hover:scale-105 hover:text-white transition-all transform active:scale-95 shadow-xl"
                >
                  EXPLORE SPECIES
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* NAVIGATION BUTTONS */}
      {!isDetailOpen && (
        <div className="absolute bottom-[10%] left-[10%] flex gap-6 z-50">
          <button onClick={prev} className="w-16 h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all flex items-center justify-center text-4xl pb-1">‹</button>
          <button onClick={next} className="w-16 h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all flex items-center justify-center text-4xl pb-1">›</button>
        </div>
      )}

      {/* DETAIL OVERLAY */}
      {isDetailOpen && (
        <div className="absolute inset-0 z-50 p-12 text-white animate-content pointer-events-none">
          {/* Top Row Containers */}
          <div className="absolute top-[18%] left-[8%] p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 pointer-events-auto">
            <h3 className="text-green-400 font-bold uppercase text-[10px] tracking-[0.3em]">Geographic Origin</h3>
            <p className="text-2xl font-light mt-2">{currentHerb.origin}</p>
          </div>

          <div className="absolute top-[18%] right-[8%] p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 text-right pointer-events-auto">
            <h3 className="text-green-400 font-bold uppercase text-[10px] tracking-[0.3em]">Culinary Usage</h3>
            <p className="text-2xl font-light mt-2">{currentHerb.usage}</p>
          </div>

          {/* Bottom Right Detailed Description */}
          <div className="absolute bottom-[10%] right-[8%] p-10 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[40px] w-[450px] pointer-events-auto">
            <h3 className="text-green-500 font-bold uppercase text-xs tracking-widest mb-4">Botanical Description</h3>
            <p className="text-xl font-light leading-relaxed text-white/90 italic">
              "{currentHerb.detailDes}"
            </p>
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
               <div>
                  <h3 className="text-green-500 font-bold uppercase text-[10px] tracking-widest">Growth Light</h3>
                  <p className="text-xl">{currentHerb.light}</p>
               </div>
               <div className="w-12 h-12 rounded-full border border-green-500/30 flex items-center justify-center text-green-500">
                  🌱
               </div>
            </div>
          </div>

          {/* Close Details Button */}
          <div className="absolute bottom-[10%] left-[8%] pointer-events-auto">
             <button 
                onClick={() => setIsDetailOpen(false)}
                className="group flex items-center gap-6 text-white/50 hover:text-white transition-all"
             >
                <div className="w-14 h-14 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                   <span className="text-xl">✕</span>
                </div>
                <div className="flex flex-col items-start">
                   <span className="font-black uppercase tracking-[0.2em] text-xs">Close Details</span>
                   <span className="text-[10px] opacity-50 uppercase">Return to slider</span>
                </div>
             </button>
          </div>

          {/* Background Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-[0.03]">
             <h2 className="text-[22vw] font-black uppercase whitespace-nowrap tracking-tighter italic">{currentHerb.name}</h2>
          </div>
        </div>
      )}
    </div>
  );
}