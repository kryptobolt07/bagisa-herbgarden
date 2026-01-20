import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Info,Bookmark } from "lucide-react";
import ClientWrapper from "./components/page"; 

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
          <header className="absolute top-0 left-0 w-full z-50 text-white body-font bg-transparent">
            <div className="container mx-auto flex flex-wrap p-6 flex-col md:flex-row items-center">
              
              <Link href="/" className="flex items-center mb-4 md:mb-0 hover:opacity-80 transition-opacity group">
                <span className="elsie-font floating-text text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                  Bagisa
                </span>
              </Link>

              <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-sm font-medium justify-center space-x-10">
                <Link href="/" className="hover:text-white/70 transition-colors uppercase tracking-widest text-[11px] font-extrabold">Home</Link>
                <Link href="/plantinfo" className="hover:text-white/70 transition-colors uppercase tracking-widest text-[11px] font-extrabold">Gallery</Link>
                <Link href="/plantmodel" className="hover:text-white/70 transition-colors uppercase tracking-widest text-[11px] font-extrabold">Interactive Space</Link>
                <Link href="/plantdisease" className="hover:text-white/70 transition-colors uppercase tracking-widest text-[11px] font-extrabold">Compendium</Link>
              </nav>

              <Link href="/plantcollection" className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all duration-300 shadow-xl" >
                <Bookmark size={22} strokeWidth={2} />
              </Link>
            </div>
          </header>

          <main>{children}</main>
        </ClientWrapper>
      </body>
    </html>
  );
}