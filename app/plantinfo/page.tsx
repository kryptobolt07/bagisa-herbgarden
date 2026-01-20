import { ArrowBigRightDash } from "lucide-react";
import Link from "next/link";

export default function PlantInfo() {
  const herbCategories = [
    { title: "Culinary", sub: "Herbs", href: "/plantinfo/cullinaryherb" },
    { title: "Medicinal", sub: "Herbs", href: "/plantinfo/medicinalherb" },
    { title: "Aromatic", sub: "Herbs", href: "/plantinfo/aromaticherb" },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="fixed top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source src="/videos/plant3.mp4" type="video/mp4" />
      </video>

      {/* Main Container */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20 md:py-32">
        
        {/* Category Wrapper */}
        <div className="w-full max-w-xl flex flex-col gap-6 md:gap-10">
          {herbCategories.map((herb) => (
            <Link 
              key={herb.title} 
              href={herb.href}
              className="group block"
            >
              <div className="w-full h-28 md:h-32 p-6 md:p-8 flex items-center justify-between 
                              backdrop-blur-md bg-white/5 rounded-2xl border border-white/20 
                              shadow-2xl transition-all duration-500 ease-out 
                              hover:bg-white/10 hover:scale-[1.02] hover:border-white/40">
                
                <div className="flex flex-col">
                  <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight 
                                 transition-transform duration-300 group-hover:translate-x-2">
                    {herb.title}
                    <span className="block text-xs md:text-sm uppercase tracking-[0.3em] text-white/50 font-bold mt-1">
                      {herb.sub}
                    </span>
                  </h1>
                </div>

                <div className="text-white/30 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-2">
                  <ArrowBigRightDash size={32} strokeWidth={1.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}