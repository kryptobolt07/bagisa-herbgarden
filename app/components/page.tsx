"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulseCustom {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        
        /* UPDATED: Loading line with color shifting tricolor gradient */
        @keyframes loaderLineTris {
          0% { width: 0%; left: 0; background-color: #30D5C8; } /* Teal */
          33% { background-color: #FFC30B; }                     /* Yellow */
          50% { width: 100%; left: 0; }
          66% { background-color: #4B0082; }                     /* Purple */
          100% { width: 0%; left: 100%; background-color: #30D5C8; }
        }

        .loader-container {
          position: fixed;
          inset: 0;
          background: #ffffff;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: opacity 0.5s ease-in-out, visibility 0.5s;
          pointer-events: none;
        }
        .loader-active { opacity: 1; visibility: visible; pointer-events: all; }
        .loader-hidden { opacity: 0; visibility: hidden; }
        .flip-horizontal { transform: scaleX(-1); }
      `}} />

      {/* LOADING OVERLAY */}
      <div className={`loader-container ${isLoading ? 'loader-active' : 'loader-hidden'}`}>
        <div className="relative flex flex-col items-center">
          
          <div className="absolute -top-32 -left-32 w-64 h-64 opacity-20 rotate-45 pointer-events-none">
          </div>
          
          <h1 className="elsie-font text-7xl md:text-8xl text-stone-900 mb-4" 
              style={{ animation: 'pulseCustom 2s infinite ease-in-out' }}>
            Bagisa
          </h1>
          
          {/* THE UPDATED TRICOLOR DASH */}
          <div className="w-48 h-[3px] bg-stone-100 overflow-hidden relative rounded-full">
            <div 
              className="absolute h-full" 
              style={{ animation: 'loaderLineTris 2s infinite ease-in-out' }}
            ></div>
          </div>
          
          <p className="mt-6 uppercase tracking-[0.3em] text-[10px] text-stone-400 font-bold">
            Cultivating Sanctuary
          </p>

          <div className="absolute -bottom-32 -right-32 w-64 h-64 opacity-20 -rotate-12 pointer-events-none">
          </div>
        </div>
      </div>

      {children}
    </>
  );
}