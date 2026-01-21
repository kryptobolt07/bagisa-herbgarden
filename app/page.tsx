"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Info, Leaf, Calendar, HelpCircle, Sparkles, MapPin, Mail, ArrowUpRight } from "lucide-react";

export default function LandingPage() {
  
  useEffect(() => {
    const observerOptions = { 
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px" 
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-white overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900 scroll-smooth">
      
      {/* 1. HERO SECTION - Responsive text and padding */}
      <div className="relative min-h-screen w-full flex items-center justify-center snap-start p-4 md:p-0">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[2s] scale-105"
          style={{ backgroundImage: "url('/images/plants3.png')" }}
        />
        <main className="reveal relative z-10 w-full md:w-[92%] min-h-[70vh] md:h-[80vh] mt-10 md:mt-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[30px] md:rounded-[40px] shadow-2xl flex flex-col overflow-hidden">
          <div className="flex-1 flex flex-col md:flex-row items-center justify-center md:justify-start px-6 md:px-20 py-12 text-white">
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-6">
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif leading-[1.1] animate-in slide-in-from-left duration-1000">
                From Nature<br />
                <span className="italic">with care</span>
              </h1>
              <p className="text-white/80 max-w-sm text-base md:text-lg animate-in fade-in duration-1000 delay-300">
                Bagisa brings the serenity of an herbal sanctuary into your modern living space.
              </p>
              <button className="px-8 md:px-10 py-3 md:py-4 bg-white text-stone-900 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-xl hover:scale-105 active:scale-95">
                <Link href="/plantinfo">Explore Now</Link>
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* 2. ABOUT BAGISA - Responsive grid and overlap */}
      <section className="reveal py-20 md:py-32 bg-white text-stone-900 snap-start relative overflow-hidden">
        <div className="absolute top-0 right-[5%] md:right-[15%] w-16 md:w-24 h-full bg-[#A2A2D0] z-0 hidden sm:block"></div>
        
        <div className="container mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-20 items-center relative z-10">
          <div className="space-y-6 md:space-y-8 order-2 md:order-1">
            <div className="flex items-center gap-3 text-[#30D5C8] font-bold uppercase tracking-widest text-xs">
              <div className="w-8 h-[1px] bg-[#30D5C8]"></div> The Herbal Sanctuary
            </div>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              About <span className="text-[#30D5C8] italic">Bagisa</span>
            </h2>
            <p className="text-lg md:text-xl text-stone-500 leading-relaxed font-light">
              We preserve ancient botanical knowledge, providing modern homes with the healing power of nature.
            </p>
            <button className="flex items-center gap-4 group font-bold">
              <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-stone-200 flex items-center justify-center group-hover:bg-[#30D5C8] group-hover:text-white transition-all">
                <Info size={18} />
              </span>
              LEARN MORE
            </button>
          </div>
          <div className="relative w-full h-[300px] md:h-[500px] z-20 order-1 md:order-2">
            <div className="w-full h-full overflow-hidden rounded-[30px] md:rounded-[40px] ">
              <img src="/images/image-removebg-preview.png" className="w-full h-full object-cover" alt="Bagisa Garden" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEDICINAL BENEFITS - Responsive flex/grid */}
      {/* 3. MEDICINAL BENEFITS - Fixed background and color consistency */}
      <section className="reveal py-20 md:py-32 text-stone-900 bg-cover bg-center relative snap-start" style={{ backgroundImage: "url('/images/image1.png')" }}>
        {/* Adjusted overlay: removed high opacity on mobile to prevent "fade" effect */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
        
        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-12 md:mb-20 text-white">
            Healing Through <br/>
            {/* Removed md:text-yellow-100 to keep it indigo-900 (or your preferred consistent color) */}
            <span className="italic text-yellow-400">Ancient Roots</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Stress Relief", icon: <Sparkles />, desc: "Calming properties to balance your modern pace." }, 
              { title: "Air Purifying", icon: <Leaf />, desc: "Natural filtration for a cleaner, fresher home." }, 
              { title: "Organic", icon: <Info />, desc: "Pure, chemical-free growth from seed to shelf." }
            ].map((b, i) => (
              <div key={i} className="p-8 rounded-[30px] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl hover:bg-white/20 transition-all group">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                  {b.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{b.title}</h3>
                <p className="text-sm text-white/70">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPO & COMMUNITY - Responsive Button Stack */}
      <section className="reveal py-20 md:py-32 bg-white snap-start">
        <div className="container mx-auto px-6 md:px-10">
          <div className="bg-[#A2A2D0]/10 rounded-[40px] p-8 md:p-20 flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl font-serif leading-none">
                <span className="text-[#6D6DA3]">The Flora</span> <br/> 
                <span className="text-[#A2A2D0] italic mix-blend-multiply opacity-90">Exhibition</span>
              </h2>
              <p className="text-[#8E8EB2] max-w-sm mx-auto lg:mx-0 font-medium">
                Immerse yourself in a world of rare botanicals and ancient medicinal wisdom.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link href="/bagisacommunity" className="px-8 py-3 bg-[#30D5C8] text-white rounded-xl font-bold text-center shadow-lg shadow-[#30D5C8]/30 hover:scale-105 transition-transform">JOIN COMMUNITY</Link>
                <button className="px-8 py-3 border text-[#6D6DA3] border-stone-200 rounded-xl font-bold hover:bg-white transition-colors">RESERVE PASS</button>
              </div>
            </div>
            <div className="w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl relative">
              <img src="/images/exihibiton.png" className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - Responsive Columns & Custom Font */}


      <style jsx>{`
        /* Import your custom font in your globals.css or here */
        @font-face {
          font-family: 'Elish Swish Caps';
          src: url('/fonts/elish-swish-caps.woff2') format('woff2'); /* Adjust path */
          font-weight: normal;
          font-style: normal;
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}