"use client";
import { useState, useEffect } from "react";
import { Trash2, ChevronDown, Bookmark, BookmarkCheck, Download, Globe } from "lucide-react";
import { jsPDF } from "jspdf";

interface Herb {
  id: number;
  name: string;
  biologicalName: string;
  discipline: string;
  disease: string;
  origin: string; 
  part: string;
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

  const downloadPDF = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();

    doc.setFont("times", "italic");
    doc.setFontSize(26);
    doc.setTextColor(48, 213, 200); 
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
      className="min-h-screen w-full bg-cover bg-fixed bg-center pt-32 pb-12 md:pt-48 md:pb-24 px-6"
      style={{ backgroundImage: "url('/images/Green background.jpeg')" }} 
    >
      <div className="max-w-7xl mx-auto">
        {/* Header with increased margin-top indirectly via container padding and mb-20 */}
        <header className="mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="reveal">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter">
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
                className="group relative p-[2px] rounded-[2rem] overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                     style={{ 
                       background: 'conic-gradient(from 0deg, #30D5C8, #FFC30B, #4B0082, #30D5C8)',
                       animation: 'spin 4s linear infinite'
                     }} 
                />

                <div className="relative bg-[#0d1a0d]/90 backdrop-blur-2xl rounded-[1.9rem] p-8 h-full z-10 border border-white/5 flex flex-col justify-between min-h-[240px]">
                  <button 
                    onClick={() => toggleBookmark(herb.id)}
                    className="absolute top-6 right-6 z-20 p-2.5 rounded-xl bg-black/40 border border-white/10 text-white hover:bg-white/20 transition-all"
                  >
                    {bookmarks.includes(herb.id) ? <BookmarkCheck className="text-yellow-400 fill-current" /> : <Bookmark />}
                  </button>

                  <div>
                    <div className="flex gap-2 mb-4">
                      <span className="text-[10px] font-black tracking-widest uppercase bg-teal-500/20 text-teal-400 px-3 py-1 rounded-md border border-teal-500/30">
                        {herb.part}
                      </span>
                      <span className="text-[10px] font-black tracking-widest uppercase bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-md border border-yellow-500/30">
                        {herb.discipline}
                      </span>
                    </div>

                    <h3 className="text-3xl font-bold text-white leading-tight mb-1">{herb.name}</h3>
                    <p className="text-[#A2A2D0] italic text-sm mb-6">{herb.biologicalName}</p>
                    
                    <div className="flex items-center gap-2 text-stone-400 text-xs uppercase tracking-widest">
                      <Globe size={14} className="text-teal-500" />
                      {herb.origin}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex justify-between items-center">
                    <span className="text-stone-500 text-[10px] font-bold uppercase tracking-tighter">Ailment: {herb.disease}</span>
                    <button onClick={() => removeFromCollection(herb.id)} className="p-2 text-stone-600 hover:text-red-500 transition-all">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-40 bg-white/5 backdrop-blur-3xl rounded-[4rem] border-2 border-dashed border-white/10 text-white/40">
            No herbs found in your collection.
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