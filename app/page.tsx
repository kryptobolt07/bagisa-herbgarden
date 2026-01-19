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
      
      {/* 1. HERO SECTION */}
      <div className="relative h-screen w-full flex items-center justify-center snap-start">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[2s] scale-105"
          style={{ backgroundImage: "url('/images/plants3.png')" }}
        />
        <main className="reveal relative z-10 w-[92%] h-[80vh] mt-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] shadow-2xl flex flex-col overflow-hidden">
          <div className="flex-1 flex flex-col md:flex-row items-center px-12 md:px-20 pb-12 text-white">
            <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
              <h1 className="text-6xl md:text-8xl font-serif leading-[1.1] animate-in slide-in-from-left duration-1000">
                Find the perfect <br />
                <span className="italic">complement</span>
              </h1>
              <p className="text-white/80 max-w-sm text-lg animate-in fade-in duration-1000 delay-300">
                Bagisa brings the serenity of an herbal sanctuary into your modern living space.
              </p>
              <button className="px-10 py-4 bg-white text-stone-900 rounded-full font-bold hover:bg-indigo-50 transition-all shadow-xl hover:scale-105 active:scale-95">
                Explore Now
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* 2. ABOUT BAGISA */}
      <section className="reveal py-32 bg-white text-stone-900 snap-start">
        <div className="container mx-auto px-10 grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-[#30D5C8] font-bold uppercase tracking-widest text-xs">
              <div className="w-8 h-[1px] bg-[#30D5C8]"></div> The Herbal Sanctuary
            </div>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">
              About <span className="text-[#30D5C8] italic">Bagisa</span>
            </h2>
            <p className="text-xl text-stone-500 leading-relaxed font-light">
              We preserve ancient botanical knowledge, providing modern homes with the healing power of nature. Every plant is raised with organic care to ensure peak medicinal potency.
            </p>
            <div className="pt-4">
               <button className="flex items-center gap-4 group font-bold">
                 <span className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-[#30D5C8] group-hover:bg-[#30D5C8] group-hover:text-white transition-all">
                   <Info size={18} />
                 </span>
                 LEARN MORE
               </button>
            </div>
          </div>
          <div className="w-full h-[500px] overflow-hidden rounded-[40px] transition-transform duration-700 hover:scale-[1.02]">
             <img 
               src="/images/image-removebg-preview.png" 
               className="w-full h-full object-cover" 
               alt="Bagisa Garden" 
             />
          </div>
        </div>
      </section>

      {/* 3. MEDICINAL BENEFITS */}
      <section className="reveal relative py-32 text-stone-900 overflow-hidden bg-cover bg-center bg-no-repeat snap-start" 
        style={{ backgroundImage: "url('/images/image1.png')" }}>
        <div className="absolute inset-0 bg-yellow-600/10 z-0 backdrop-blur-sm"></div>
        <div className="container mx-auto px-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-serif leading-tight text-stone-900">
                Healing Through <br /> 
                <span className="italic text-yellow-100 drop-shadow-md">Ancient Roots</span>
              </h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Anti-Inflammatory", icon: <Leaf size={28} /> },
              { title: "Stress Relief", icon: <Sparkles size={28} /> },
              { title: "Air Purification", icon: <Info size={28} /> },
            ].map((benefit, i) => (
              <div 
                key={i} 
                className="group relative p-8 rounded-[40px] bg-white/20 backdrop-blur-md border border-white/30 shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:bg-white/40"
              >
                <div className="w-16 h-16 rounded-full border border-stone-900/20 flex items-center justify-center text-stone-900 mb-8 bg-white/20">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{benefit.title}</h3>
                <p className="text-stone-900/80 leading-relaxed font-medium">
                  Plants like Ashwagandha and Turmeric carefully cultivated for daily wellness rituals.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXHIBITION: IMAGE FIT FIX */}
      <section className="reveal py-32 bg-white text-stone-900 snap-start">
        <div className="container mx-auto px-10">
          <div className="bg-[#A2A2D0]/5 rounded-[50px] p-12 md:p-24 border border-[#A2A2D0]/20 flex flex-col md:flex-row items-center gap-16 overflow-hidden">
            <div className="w-full md:w-1/2 space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-[#A2A2D0] text-white text-[10px] font-bold tracking-[0.3em]">
                UPCOMING EXPO
              </div>
              <h2 className="text-5xl md:text-7xl font-serif leading-none">
                The Flora <br /> <span className="text-[#A2A2D0] italic">Exhibition</span>
              </h2>
              <p className="text-lg text-stone-500 font-light">
                Join us for a 3-day immersive journey into rare medicinal species.
              </p>
              <button className="group flex items-center gap-4 text-[#A2A2D0] font-black tracking-widest text-sm">
                RESERVE YOUR PASS <Calendar className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
            <div className="w-full md:w-1/2 relative flex justify-center items-center">
               {/* FIX: Image now perfectly fills the circle container */}
               <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-white rounded-full shadow-2xl border border-stone-100 overflow-hidden group">
                  <img 
                    src="/images/exihibiton.png" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt="Expo" 
                  />
                  <div className="absolute inset-0 bg-[#A2A2D0]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="reveal py-32 bg-black text-white snap-start">
        <div className="container mx-auto px-10">
          <div className="mb-16">
            <h2 className="text-5xl font-serif mb-4">
              Common <span className="text-[#A2A2D0] italic">Questions</span>
            </h2>
            <p className="text-stone-400 max-w-md">
              Everything you need to know about bringing Bagisa's herbal wisdom into your home.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: "Indoor Care", a: "Specific guides with every purchase.", icon: <Leaf className="text-[#30D5C8]" size={24} /> },
              { q: "Consultations", a: "Virtual garden styling available.", icon: <HelpCircle className="text-[#FFC30B]" size={24} /> },
              { q: "Organic", a: "100% organic standards.", icon: <Sparkles className="text-[#A2A2D0]" size={24} /> },
            ].map((faq, i) => (
              <div key={i} className="p-10 bg-stone-900/50 border border-stone-800 rounded-[30px] hover:scale-[1.02] transition-all">
                <div className="mb-6 w-12 h-12 rounded-full bg-stone-800 flex items-center justify-center">{faq.icon}</div>
                <h3 className="text-xl font-bold mb-4 tracking-tight">{faq.q}</h3>
                <p className="text-stone-400 leading-relaxed text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative bg-stone-950 text-white pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-10 grid md:grid-cols-4 gap-16">
          <div className="md:col-span-2 space-y-8">
            <h3 className="text-3xl font-serif font-bold">Bagisa<span className="text-[#30D5C8]">.</span></h3>
            <p className="text-stone-400 max-w-sm font-light">Bridging herbal wisdom and modern spaces.</p>
          </div>
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-bold">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-[#30D5C8] transition-colors flex items-center gap-2 group">Home <ArrowUpRight size={14}/></Link></li>
              <li><Link href="/plantinfo" className="hover:text-[#FFC30B] transition-colors flex items-center gap-2 group">Gallery <ArrowUpRight size={14}/></Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-bold">Inquiries</h4>
            <ul className="space-y-4 text-sm text-stone-400 font-light">
              <li className="flex items-start gap-3"><MapPin size={18} className="text-[#FFC30B]" /> Mumbai</li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-[#30D5C8]" /> hello@bagisa.com</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* GLOBAL TRANSITION STYLES */}
      <style jsx>{`
        .reveal {
          opacity: 0;
          transform: translateY(60px) scale(0.98);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
          filter: blur(10px);
        }
        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0px);
        }
        :global(html) {
          scroll-snap-type: y proximity;
        }
      `}</style>
    </div>
  );
}