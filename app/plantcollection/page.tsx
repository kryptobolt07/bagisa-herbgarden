"use client";
import { useState, useEffect } from "react";
import { Trash2, X, ChevronDown, Bookmark, BookmarkCheck, Download, Globe, Sprout } from "lucide-react";
import { jsPDF } from "jspdf";

interface Herb {
  id: number;
  name: string;
  biologicalName: string; // Added Biological Name
  image: string;
  discipline: string;
  disease: string;
  origin: string; 
  part: string; // Added Part of Plant
}

export default function BookMark() {
  const [collection, setCollection] = useState<Herb[]>([]);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [selectedDiscipline, setSelectedDiscipline] = useState("All Discipline");
  const [selectedDisease, setSelectedDisease] = useState("All Ailments");

  useEffect(() => {
    const savedHerbs = localStorage.getItem("herb-collection");
    if (savedHerbs) {
      setCollection(JSON.parse(savedHerbs));
    }
  }, []);

  // --- PDF GENERATION WITH LOGO & NEW FIELDS ---
  const downloadPDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();

    // Bagisa Logo in Elise-style (Times Italic)
    doc.setFont("times", "italic");
    doc.setFontSize(26);
    doc.setTextColor(48, 213, 200); // Teal (#30D5C8)
    doc.text("Bagisa.", 165, 20);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(30, 30, 30);
    doc.text("My Herbal Collection", 20, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Report Generated: ${date}`, 20, 28);
    doc.line(20, 33, 190, 33);

    let y = 45;
    filteredCollection.forEach((herb, i) => {
      if (y > 270) { doc.addPage(); y = 20; }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(`${i + 1}. ${herb.name.toUpperCase()}`, 20, y);
      
      doc.setFont("times", "italic");
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(herb.biologicalName || "Species Not Specified", 25, y + 6);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Part: ${herb.part} | Origin: ${herb.origin} | System: ${herb.discipline}`, 25, y + 12);
      
      y += 25;
    });

    doc.save("bagisa-collection.pdf");
  };

  const toggleBookmark = (id: number) => {
    setBookmarks(prev => prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]);
  };

  const removeFromCollection = (id: number) => {
    const updated = collection.filter(herb => herb.id !== id);
    setCollection(updated);
    localStorage.setItem("herb-collection", JSON.stringify(updated));
  };

  const filteredCollection = collection.filter((herb) => {
    const disciplineMatch = selectedDiscipline === "All Discipline" || herb.discipline === selectedDiscipline;
    const diseaseMatch = selectedDisease === "All Ailments" || herb.disease === selectedDisease;
    return disciplineMatch && diseaseMatch;
  });

  const disciplines = ["All Discipline", "Ayurveda", "Unani", "Siddha", "Modern Herbalism"];
  const diseases = ["All Ailments", "Digestion", "Immunity", "Skin Care", "Stress Relief"];

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-fixed bg-center py-12 md:py-24 px-6"
      style={{ backgroundImage: "url('/images/Green background.jpeg')" }} 
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="reveal">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tighter">
              Collection<span className="text-teal-400">.</span>
            </h1>
            <div className="h-2 w-36 bg-yellow-400 rounded-full"></div>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative group">
              <select 
                onChange={(e) => setSelectedDiscipline(e.target.value)}
                className="appearance-none bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-4 rounded-2xl font-bold cursor-pointer pr-12 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
              >
                {disciplines.map(d => <option key={d} value={d} className="bg-stone-900">{d}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white pointer-events-none" size={20} />
            </div>

            <div className="relative group">
              <select 
                onChange={(e) => setSelectedDisease(e.target.value)}
                className="appearance-none bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-4 rounded-2xl font-bold cursor-pointer pr-12 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
              >
                {diseases.map(d => <option key={d} value={d} className="bg-stone-900">{d}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white pointer-events-none" size={20} />
            </div>

            <button 
              onClick={downloadPDF}
              className="p-4 bg-teal-500 text-white rounded-2xl hover:bg-teal-400 transition-all shadow-lg flex items-center gap-2 font-bold"
            >
              <Download size={20} /> <span className="hidden sm:inline">Export PDF</span>
            </button>
          </div>
        </header>

        {filteredCollection.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredCollection.map((herb) => (
              <div 
                key={herb.id} 
                className="group relative p-[2px] rounded-[2.5rem] overflow-hidden"
              >
                {/* REVOLVING TRICOLOR BORDER */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                     style={{ 
                       background: 'conic-gradient(from 0deg, #30D5C8, #FFC30B, #4B0082, #30D5C8)',
                       animation: 'spin 4s linear infinite'
                     }} 
                />

                <div className="relative bg-[#0d1a0d]/90 backdrop-blur-2xl rounded-[2.4rem] p-6 h-full z-10 border border-white/5 flex flex-col">
                  <button 
                    onClick={() => toggleBookmark(herb.id)}
                    className="absolute top-8 right-8 z-20 p-2.5 rounded-xl bg-black/40 border border-white/10 text-white hover:bg-white/20 transition-all"
                  >
                    {bookmarks.includes(herb.id) ? <BookmarkCheck className="text-yellow-400 fill-current" /> : <Bookmark />}
                  </button>

                  {/* SQUARE IMAGE */}
                  <div className="aspect-square overflow-hidden rounded-[1.8rem] mb-6 shadow-2xl bg-stone-900">
                    <img src={herb.image} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt={herb.name} />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex gap-2 mb-3">
                        <span className="text-[9px] font-black tracking-widest uppercase bg-teal-500/20 text-teal-400 px-3 py-1 rounded-md border border-teal-500/30">
                          {herb.part}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white leading-tight">{herb.name}</h3>
                      <p className="text-[#A2A2D0] italic text-xs mb-4">{herb.biologicalName}</p>
                      
                      <div className="flex items-center gap-2 text-stone-400 text-[10px] uppercase tracking-widest">
                        <Globe size={12} className="text-teal-500" />
                        {herb.origin}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/5 flex justify-end">
                      <button onClick={() => removeFromCollection(herb.id)} className="p-2 text-stone-600 hover:text-red-500 transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-white/5 backdrop-blur-3xl rounded-[4rem] border-2 border-dashed border-white/10 text-white/40">
            No herbs found.
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}