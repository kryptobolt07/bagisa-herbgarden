"use client";
import { useState, useEffect } from "react";
import { Trash2, X, Filter, SlidersHorizontal, Bookmark, BookmarkCheck, Download } from "lucide-react";
import { jsPDF } from "jspdf"; // Import jsPDF

interface Herb {
  id: number;
  name: string;
  image: string;
  discipline: string;
  disease: string;
}

export default function BookMark() {
  const [collection, setCollection] = useState<Herb[]>([]);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [selectedDiscipline, setSelectedDiscipline] = useState("All");
  const [selectedDisease, setSelectedDisease] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const savedHerbs = localStorage.getItem("herb-collection");
    if (savedHerbs) {
      setCollection(JSON.parse(savedHerbs));
    } else {
      setCollection([]);
    }
  }, []);

  // --- PDF GENERATION LOGIC ---
  const downloadPDF = () => {
    const doc = new jsPDF();
    const title = "My Herbal Collection";
    const date = new Date().toLocaleDateString();

    // Styling the PDF
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(20, 100, 80); // Dark Teal
    doc.text(title, 20, 20);

    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated on: ${date}`, 20, 30);
    doc.line(20, 35, 190, 35); // Horizontal line

    let yOffset = 50;

    filteredCollection.forEach((herb, index) => {
      if (yOffset > 270) { // Add new page if list is too long
        doc.addPage();
        yOffset = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text(`${index + 1}. ${herb.name}`, 20, yOffset);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(`Tradition: ${herb.discipline} | Target: ${herb.disease}`, 25, yOffset + 7);
      
      yOffset += 20;
    });

    doc.save("my-herb-collection.pdf");
  };

  const toggleBookmark = (id: number) => {
    let updated = bookmarks.includes(id) 
      ? bookmarks.filter(b => b !== id) 
      : [...bookmarks, id];
    setBookmarks(updated);
    localStorage.setItem("user-bookmarks", JSON.stringify(updated));
  };

  const removeFromCollection = (id: number) => {
    const updated = collection.filter(herb => herb.id !== id);
    setCollection(updated);
    localStorage.setItem("herb-collection", JSON.stringify(updated));
  };

  const filteredCollection = collection.filter((herb) => {
    const disciplineMatch = selectedDiscipline === "All" || herb.discipline === selectedDiscipline;
    const diseaseMatch = selectedDisease === "All" || herb.disease === selectedDisease;
    return disciplineMatch && diseaseMatch;
  });

  const SidebarContent = () => (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-yellow-400 mb-6 border-b border-yellow-400/20 pb-2 flex items-center gap-2">
          <Filter size={18} /> Discipline
        </h2>
        <div className="space-y-2">
          {disciplines.map((item) => (
            <button
              key={item}
              onClick={() => { setSelectedDiscipline(item); setIsSidebarOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-300 ${
                selectedDiscipline === item 
                ? "bg-teal-500 text-white translate-x-2 shadow-lg shadow-teal-900/40" 
                : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-yellow-400 mb-6 border-b border-yellow-400/20 pb-2 flex items-center gap-2">
           Disease Type
        </h2>
        <div className="space-y-2">
          {diseases.map((item) => (
            <button
              key={item}
              onClick={() => { setSelectedDisease(item); setIsSidebarOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-300 ${
                selectedDisease === item 
                ? "bg-teal-500 text-white translate-x-2 shadow-lg shadow-teal-900/40" 
                : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const disciplines = ["All", "Ayurveda", "Unani", "Siddha", "Modern Herbalism"];
  const diseases = ["All", "Digestion", "Immunity", "Skin Care", "Stress Relief"];

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-fixed bg-center bg-no-repeat py-12 md:py-24 px-6"
      style={{ backgroundImage: "url('/images/Green background.jpeg')" }} 
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        
        <aside className="hidden md:block w-1/4">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 sticky top-10 shadow-2xl">
            <SidebarContent />
          </div>
        </aside>

        {isSidebarOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-[85%] bg-[#0d1a0d]/95 backdrop-blur-3xl border-r border-white/10 p-10 shadow-2xl">
              <div className="flex justify-between items-center mb-10">
                <span className="text-white font-bold text-2xl tracking-tight">Refine</span>
                <button onClick={() => setIsSidebarOpen(false)} className="text-white p-2 bg-white/10 rounded-full">
                  <X size={20} />
                </button>
              </div>
              <SidebarContent />
            </div>
          </div>
        )}

        <main className="w-full md:w-3/4">
          <header className="mb-12 mt-8 md:mt-0 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tighter">
                My Collection
              </h1>
              <div className="h-2 w-36 bg-yellow-400 rounded-full"></div>
            </div>

            {/* DOWNLOAD BUTTON */}
            {filteredCollection.length > 0 && (
              <button 
                onClick={downloadPDF}
                className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-bold hover:bg-teal-500 hover:border-teal-400 transition-all shadow-xl group"
              >
                <Download size={20} className="group-hover:animate-bounce" />
                Download PDF
              </button>
            )}
          </header>
          
          <div className="mb-10 flex gap-4">
             <button 
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden flex items-center gap-3 px-6 py-3 bg-teal-500 text-white rounded-2xl font-bold shadow-xl shadow-teal-900/40 active:scale-95 transition-all"
              >
                <SlidersHorizontal size={20} />
                Filters
              </button>
          </div>

          {filteredCollection.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCollection.map((herb) => (
                <div 
                  key={herb.id} 
                  className="bg-white/5 backdrop-blur-xl rounded-[3rem] p-6 border border-white/10 hover:border-teal-400/40 transition-all duration-500 group relative shadow-xl"
                >
                  <button 
                    onClick={() => toggleBookmark(herb.id)}
                    className="absolute top-10 right-10 z-20 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:scale-110 hover:bg-white/20 transition-all active:scale-90 shadow-lg"
                  >
                    {bookmarks.includes(herb.id) ? (
                      <BookmarkCheck size={24} className="text-yellow-400 fill-yellow-400" />
                    ) : (
                      <Bookmark size={24} />
                    )}
                  </button>

                  <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[2rem] bg-black/40 shadow-inner">
                    <img 
                      src={herb.image} 
                      alt={herb.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
                    />
                  </div>
                  
                  <div className="px-2">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-[10px] font-black text-teal-300 uppercase tracking-widest px-3 py-1.5 bg-teal-950/60 rounded-full border border-teal-500/30">
                        {herb.discipline}
                      </span>
                      <span className="text-[10px] font-black text-yellow-400 uppercase tracking-widest px-3 py-1.5 bg-yellow-950/60 rounded-full border border-yellow-500/30">
                        {herb.disease}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-yellow-400 transition-colors leading-tight">
                      {herb.name}
                    </h3>
                    <div className="mt-8 flex items-center justify-between pt-6 border-t border-white/5">
                      <span className="text-2xl font-black text-white italic">Rs. 599/-</span>
                      <button 
                        onClick={() => removeFromCollection(herb.id)}
                        className="h-12 w-12 flex items-center justify-center bg-white/5 hover:bg-red-500/40 rounded-2xl text-white transition-all transform hover:rotate-12 border border-white/10"
                      >
                        <Trash2 size={22} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-40 bg-white/5 backdrop-blur-md rounded-[4rem] border-2 border-dashed border-white/10">
              <p className="text-white/40 text-2xl font-light">No matches found in your garden.</p>
              <button 
                onClick={() => {setSelectedDiscipline("All"); setSelectedDisease("All");}}
                className="mt-6 text-yellow-400 font-bold text-lg hover:text-yellow-300 transition-colors"
              >
                View all plants
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}