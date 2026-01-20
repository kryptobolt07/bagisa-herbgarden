"use client"; // This handles the interaction

import React, { useState } from "react";
import Link from "next/link";
import { Bookmark, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Herb Scanner", href: "/herbs-scanner" },
    { name: "Gallery", href: "/plantinfo" },
    { name: "Interactive Space", href: "/plantmodel" },
    { name: "Compendium", href: "/plantdisease" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white bg-transparent">
      <div className="container mx-auto flex p-6 items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <span className="elsie-font floating-text text-4xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            Bagisa
          </span>
        </Link>

        {/* DESKTOP NAV (Hidden on mobile) */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="hover:text-white/70 transition-colors uppercase tracking-widest text-[11px] font-extrabold"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* ACTIONS & HAMBURGER */}
        <div className="flex items-center space-x-4">
          <Link 
            href="/plantcollection" 
            className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all shadow-xl"
          >
            <Bookmark size={20} />
          </Link>

          {/* HAMBURGER BUTTON (Only visible on mobile) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-stone-950/95 backdrop-blur-2xl border-b border-white/10 py-10 px-6 shadow-2xl">
          <div className="flex flex-col space-y-8 text-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-xl font-bold uppercase tracking-[0.3em] text-white hover:text-[#30D5C8] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}