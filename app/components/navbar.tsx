"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Bookmark, Menu, X, Instagram, Twitter, Mail } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isLight = pathname?.startsWith("/plantmodel");

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Herb Scanner", href: "/herbs-scanner" },
    { name: "Gallery", href: "/plantinfo" },
    { name: "Interactive Space", href: "/plantmodel" },
    { name: "Compendium", href: "/plantdisease" },
  ];

  return (
    <header className={`absolute top-0 left-0 w-full z-[100] mb-8 ${isLight ? "text-slate-900 bg-white border-b border-slate-200" : "text-white bg-transparent"}`}>
      <div className="container mx-auto flex p-6 items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity z-[110]">
          <span className={`elsie-font text-4xl md:text-6xl font-black tracking-tight transition-colors duration-300 ${isLight ? (isOpen ? "text-white" : "text-stone-950") : "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"}`}>
            Bagisa
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`${isLight ? "text-slate-700 hover:text-teal-600" : "hover:text-teal-400"} transition-colors uppercase tracking-[0.2em] text-[11px] font-extrabold`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center space-x-3 md:space-x-4 z-[110]">
          <Link 
            href="/plantcollection" 
            className={`inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full transition-all shadow-xl ${isLight ? "border border-white/40 bg-white/40 backdrop-blur-lg text-slate-900 hover:bg-white/70 shadow-lg" : "border border-white/20 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black"}`}
          >
            <Bookmark size={18} />
          </Link>

          {/* IMPROVED HAMBURGER BUTTON */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full transition-all active:scale-90 ${isLight ? "bg-white/40 backdrop-blur-lg border border-white/40 text-slate-900 hover:bg-white/70 shadow-lg" : "bg-white/10 backdrop-blur-md border border-white/20 text-white"}`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* LUXURY MOBILE MENU OVERLAY */}
      <div 
        className={`fixed inset-0 bg-stone-950 transition-all duration-500 ease-in-out z-[105] md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Background Decorative Element */}
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[40%] bg-teal-500/10 blur-[120px] rounded-full" />
        
        <div className="flex flex-col h-full justify-between p-10 pt-32">
          {/* Nav Links with Staggered-style look */}
          <nav className="flex flex-col space-y-6">
            <p className="text-teal-500 text-[10px] font-black uppercase tracking-[0.5em] mb-2">Navigation</p>
            {navLinks.map((link, idx) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className={`text-4xl font-black uppercase tracking-tighter text-white hover:text-teal-400 transition-all transform ${
                  isOpen ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {link.name}<span className="text-teal-500">.</span>
              </Link>
            ))}
          </nav>

          {/* Footer of Mobile Menu */}
          <div className={`space-y-8 transition-all duration-700 delay-500 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="h-[1px] w-full bg-white/10" />
            <div className="flex justify-between items-center">
               <div className="flex space-x-6">
                  <Instagram size={20} className="text-white/50 hover:text-white transition-colors" />
                  <Twitter size={20} className="text-white/50 hover:text-white transition-colors" />
                  <Mail size={20} className="text-white/50 hover:text-white transition-colors" />
               </div>
               <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Bagisa © 2024</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}