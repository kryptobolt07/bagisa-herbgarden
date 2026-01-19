"use client";

import { useState } from "react";
import Link from "next/link";

export default function MedicinalHerb() {
  const herbs = [
    { 
      id: 1, name: "Aloe Vera", des: "Soothing & Healing gel", 
      detailDes: "Aloe Vera is a succulent plant species of the genus Aloe. It is widely used in alternative medicine for its thick, translucent gel that treats burns, skin irritations, and promotes hydration.",
      origin: "Arabian Peninsula", usage: "Skin Care & Health", light: "Bright Indirect Light", img: "/images/MH/MH11.png" 
    },
    { 
      id: 2, name: "Turmeric", des: "Ancient Anti-inflammatory", 
      detailDes: "Turmeric is a flowering plant of the ginger family. Its rhizomes contain Curcumin, a powerful bioactive compound known for its potent anti-inflammatory and antioxidant properties.",
      origin: "Indian Subcontinent", usage: "Supplements & Cooking", light: "Warm & Humid", img: "/images/MH/MH12.png" 
    },
    { 
      id: 3, name: "Ginger", des: "Digestive & Immunity booster", 
      detailDes: "Ginger is a spicy, pungent root that has been used for millennia to treat nausea and the common cold. It helps stimulate digestion and reduce muscle pain.",
      origin: "Maritime Southeast Asia", usage: "Tonics & Digestion", light: "Partial Shade", img: "/images/MH/MH121.png" 
    },
    { 
      id: 4, name: "Ashwagandha", des: "Stress-relieving Adaptogen", 
      detailDes: "Known as 'Indian Ginseng', Ashwagandha is a cornerstone of Ayurvedic medicine. It is an adaptogen that helps the body manage stress and boosts brain function.",
      origin: "India & North Africa", usage: "Vitality & Stress", light: "Full Sun", img: "/images/MH/MH14.png" 
    },
  ];

  const [active, setActive] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const next = () => setActive((p) => (p + 1) % herbs.length);
  const prev = () => setActive((p) => (p - 1 + herbs.length) % herbs.length);
  
  const currentHerb = herbs[active];

  return (
    <div className="fixed inset-0 w-full h-screen bg-black overflow-hidden font-sans select-none z-[9999]">
      
      <style jsx>{`
        @keyframes slideFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-content { animation: slideFadeUp 0.8s ease-out forwards; }
      `}</style>

      {/* HEADER */}
      <header className="absolute top-0 left-0 w-full p-10 flex justify-between items-center z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <h2 className="text-white text-2xl font-black tracking-[0.4em] uppercase">
            BAGISA
          </h2>
        </div>
        
        <Link href="/plantinfo" className="pointer-events-auto">
          <div className="flex items-center gap-4 group cursor-pointer">
            <span className="text-white/50 uppercase font-bold text-[10px] tracking-[0.3em] group-hover:text-amber-400 transition-all">
              EXIT GALLERY
            </span>
            <div className="w-12 h-12 border border-white/20 text-white rounded-full flex items-center justify-center bg-white/5 backdrop-blur-md group-hover:border-amber-400 group-hover:text-amber-400 transition-all">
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
                  className="mt-10 px-12 py-4 border border-white/30 backdrop-blur-md bg-white/10 text-white font-extrabold rounded-full animate-content [animation-delay:300ms] hover:bg-amber-400 hover:border-amber-400 hover:text-black transition-all transform active:scale-95 shadow-xl"
                >
                  DISCOVER HEALING
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* NAVIGATION BUTTONS */}
      {!isDetailOpen && (
        <div className="absolute bottom-[10%] left-[10%] flex gap-6 z-50">
          <button onClick={prev} className="w-16 h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:border-amber-400 hover:text-amber-400 transition-all flex items-center justify-center text-4xl pb-1">‹</button>
          <button onClick={next} className="w-16 h-16 border-2 border-white/10 text-white rounded-full bg-white/5 backdrop-blur-md hover:border-amber-400 hover:text-amber-400 transition-all flex items-center justify-center text-4xl pb-1">›</button>
        </div>
      )}

      {/* DETAIL OVERLAY */}
      {isDetailOpen && (
        <div className="absolute inset-0 z-50 p-12 text-white animate-content pointer-events-none">
          {/* Top Row Containers */}
          <div className="absolute top-[18%] left-[8%] p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 pointer-events-auto">
            <h3 className="text-amber-400 font-bold uppercase text-[10px] tracking-[0.3em]">Native Habitat</h3>
            <p className="text-2xl font-light mt-2">{currentHerb.origin}</p>
          </div>

          <div className="absolute top-[18%] right-[8%] p-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl w-80 text-right pointer-events-auto">
            <h3 className="text-amber-400 font-bold uppercase text-[10px] tracking-[0.3em]">Therapeutic Use</h3>
            <p className="text-2xl font-light mt-2">{currentHerb.usage}</p>
          </div>

          {/* Bottom Right Detailed Description */}
          <div className="absolute bottom-[10%] right-[8%] p-10 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[40px] w-[450px] pointer-events-auto">
            <h3 className="text-amber-500 font-bold uppercase text-xs tracking-widest mb-4">Medicinal Profile</h3>
            <p className="text-xl font-light leading-relaxed text-white/90 italic">
              "{currentHerb.detailDes}"
            </p>
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
               <div>
                  <h3 className="text-amber-500 font-bold uppercase text-[10px] tracking-widest">Environment</h3>
                  <p className="text-xl">{currentHerb.light}</p>
               </div>
               <div className="w-12 h-12 rounded-full border border-amber-500/30 flex items-center justify-center text-amber-500">
                  ✨
               </div>
            </div>
          </div>

          {/* Close Details Button */}
          <div className="absolute bottom-[10%] left-[8%] pointer-events-auto">
             <button 
                onClick={() => setIsDetailOpen(false)}
                className="group flex items-center gap-6 text-white/50 hover:text-white transition-all"
             >
                <div className="w-14 h-14 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-amber-400 group-hover:text-amber-400 transition-all text-xl">
                   ✕
                </div>
                <div className="flex flex-col items-start">
                   <span className="font-black uppercase tracking-[0.2em] text-xs">Close Profile</span>
                   <span className="text-[10px] opacity-50 uppercase">Return to medicinal gallery</span>
                </div>
             </button>
          </div>

          {/* Background Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-[0.05]">
             <h2 className="text-[22vw] font-black uppercase whitespace-nowrap tracking-tighter italic text-amber-500">{currentHerb.name}</h2>
          </div>
        </div>
      )}
    </div>
  );
}