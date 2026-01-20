import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Info,Bookmark,Mail,MapPin } from "lucide-react";
import ClientWrapper from "./components/page"; 
import Navbar from "./components/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Bagisa",
  description: "Ancient herbal wisdom for modern living.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Elsie+Swash+Caps:wght@400;900&display=swap" 
          rel="stylesheet" 
        />
        <script src="https://cdn.tailwindcss.com" async></script>
      </head>
      <body className="antialiased">
        <style dangerouslySetInnerHTML={{ __html: `
          .elsie-font { font-family: 'Elsie Swash Caps', serif; }
          @keyframes textFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
          }
          .floating-text { animation: textFloat 4s ease-in-out infinite; }
        `}} />

        <ClientWrapper>
          <Navbar/>
          <main>{children}</main>
          <footer className="bg-stone-950 text-white pt-20 pb-10">
                  <div className="container mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
                    <div className="sm:col-span-2">
                      <h3 className="text-5xl md:text-6xl elsie-font tracking-tight mb-6">
                        Bagisa<span className="text-[#30D5C8]">.</span>
                      </h3>
                      <p className="text-stone-400 max-w-xs mb-8">Bridging ancient herbal wisdom with modern living spaces.</p>
                      
                      {/* SOCIAL SVGs */}
                      <div className="flex gap-5">
                        <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-[#30D5C8] transition-all group">
                          <svg className="w-5 h-5 fill-white group-hover:scale-110" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-[#1DA1F2] transition-all group">
                          <svg className="w-5 h-5 fill-white group-hover:scale-110" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-[#4267B2] transition-all group">
                          <svg className="w-5 h-5 fill-white group-hover:scale-110" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                        </a>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold tracking-widest text-stone-500 uppercase">Navigation</h4>
                      <Link href="/bagisacommunity" className="block text-sm hover:text-[#30D5C8] transition-colors">Community</Link>
                      <Link href="/plantinfo" className="block text-sm hover:text-[#30D5C8] transition-colors">Gallery</Link>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold tracking-widest text-stone-500 uppercase">Contact</h4>
                      <p className="text-sm text-stone-400 flex items-center gap-2 font-light"><Mail size={14} className="text-[#30D5C8]"/> hello@bagisa.com</p>
                      <p className="text-sm text-stone-400 flex items-center gap-2 font-light"><MapPin size={14} className="text-[#30D5C8]"/> Mumbai, IN</p>
                    </div>
                  </div>
                  <div className="container mx-auto px-6 md:px-10 mt-20 pt-8 border-t border-white/5 text-[10px] text-stone-600 tracking-widest text-center md:text-left">
                    © 2024 BAGISA HERBALS. ALL RIGHTS RESERVED.
                  </div>
                </footer>
        </ClientWrapper>
      </body>
    </html>
  );
}