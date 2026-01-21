"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { AYUSH_INVENTORY, Plant } from '@/app/lib/plantData';
import { Search, Command, BookmarkPlus, CheckCircle2 } from 'lucide-react';

// Define the shape of the herb object stored in LocalStorage
interface StoredHerb {
  id: number | string;
  name: string;
  botanical: string;
  part: string;
  image: string;
  discipline: string;
  disease: string;
}

const AyushCompendium: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('All');
  const [savedIds, setSavedIds] = useState<number[]>([]);

  // Sync with Local Storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("herb-collection");
    if (saved) {
      try {
        const parsed: StoredHerb[] = JSON.parse(saved);
        // Map to number and filter out any invalid entries
        const ids = parsed
          .map((p) => Number(p.id))
          .filter((id) => !isNaN(id));
        setSavedIds(ids);
      } catch (error) {
        console.error("Error parsing local storage", error);
      }
    }
  }, []);

  const handleSaveToCollection = (plant: Plant) => {
    const existingData = localStorage.getItem("herb-collection");
    let collection: any[] = existingData ? JSON.parse(existingData) : [];

    // FIX: We cast both to Number and use .some() for a cleaner boolean check
    // This removes the "no overlap" error by ensuring both sides are identical types
    const isAlreadySaved = collection.some((p: any) => Number(p.id) === Number(plant.id));

    if (!isAlreadySaved) {
      const herbToSave = {
        id: Number(plant.id), // Ensure stored ID is a number
        name: plant.name,
        botanical: plant.botanical, 
        part: plant.part,           
        image: "/images/plants/default.png", 
        discipline: plant.discipline[0], 
        disease: plant.disease[0],
      };
      
      const newCollection = [...collection, herbToSave];
      localStorage.setItem("herb-collection", JSON.stringify(newCollection));
      setSavedIds([...savedIds, Number(plant.id)]);
    } else {
      // FIX: Apply the same Number casting here to ensure the filter works correctly
      const newCollection = collection.filter((p: any) => Number(p.id) !== Number(plant.id));
      localStorage.setItem("herb-collection", JSON.stringify(newCollection));
      setSavedIds(savedIds.filter(id => id !== Number(plant.id)));
    }
  };

  const isSearching = searchTerm.trim().length > 0 || selectedDiscipline !== 'All';

  const getDisciplineStyles = (discipline: string) => {
    switch (discipline.toLowerCase()) {
      case 'ayurveda': return 'bg-[#fef9c3]/80 text-[#a16207] border-[#facc15]/30';
      case 'unani': return 'bg-[#ccfbf1]/80 text-[#0d9488] border-[#2dd4bf]/30';
      case 'siddha': return 'bg-[#e0e7ff]/80 text-[#4338ca] border-[#818cf8]/30';
      case 'homeopathy': return 'bg-[#ecfeff]/80 text-[#0891b2] border-[#22d3ee]/30';
      default: return 'bg-white/50 text-gray-700 border-white/20';
    }
  };

  const recommendations = useMemo(() => {
    if (!isSearching) return [];
    return AYUSH_INVENTORY.filter((plant) => {
      const matchesSearch = 
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.disease.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesDiscipline = selectedDiscipline === 'All' || plant.discipline.includes(selectedDiscipline);
      return matchesSearch && matchesDiscipline;
    });
  }, [searchTerm, selectedDiscipline, isSearching]);

  return (
    <div className="relative min-h-screen w-full font-sans overflow-hidden">
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/image2.png')` }} 
      />
      
      <div className="relative z-10 flex flex-col items-center px-6 pt-24 pb-20 min-h-screen bg-white/10 backdrop-blur-[2px]">
        
        {/* Search Header */}
        <div className="w-full max-w-2xl group transition-all duration-500">
          <div className="relative flex items-center bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-1">
            <Search className="absolute left-4 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for herbs or ailments..."
              className="w-full pl-12 pr-16 py-4 bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-500 text-lg"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute right-4 flex items-center gap-1 text-gray-400 bg-gray-200/50 px-2 py-1 rounded-md border border-white/20 text-xs">
              <Command size={12} /> + /
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-4">
            {['All', 'Ayurveda', 'Unani', 'Siddha'].map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDiscipline(d)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  selectedDiscipline === d 
                  ? 'bg-white text-gray-900 border-white shadow-lg' 
                  : 'bg-white/20 text-gray-700 border-white/20 backdrop-blur-md hover:bg-white/40'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Results Grid */}
        <div className="mt-12 w-full max-w-5xl">
          {!isSearching ? (
             <div className="h-64 rounded-3xl border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center">
                <p className="text-gray-500 font-light italic">Start searching to explore botanical records...</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in zoom-in duration-700">
              {recommendations.map((plant) => (
                <div 
                  key={plant.id} 
                  className="bg-white/40 backdrop-blur-lg border border-white/40 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 relative"
                >
                  <button 
                    onClick={() => handleSaveToCollection(plant)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/50 transition-colors"
                    title={savedIds.includes(Number(plant.id)) ? "Remove from Collection" : "Add to Collection"}
                  >
                    {savedIds.includes(Number(plant.id)) ? (
                      <CheckCircle2 className="text-teal-600 w-6 h-6" />
                    ) : (
                      <BookmarkPlus className="text-gray-500 w-6 h-6" />
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {plant.discipline.map(disc => (
                      <span key={disc} className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDisciplineStyles(disc)}`}>
                        {disc}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 pr-8">{plant.name}</h3>
                  <p className="text-xs italic text-gray-500 mb-4">{plant.botanical}</p>
                  
                  <div className="space-y-1 text-sm text-gray-700 mb-4">
                    <p><strong>Part Used:</strong> {plant.part}</p>
                    <p className="line-clamp-1"><strong>Habitat:</strong> {plant.origin}</p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {plant.disease.slice(0, 3).map(d => (
                      <span key={d} className="px-2 py-0.5 bg-white/30 text-gray-600 text-[10px] rounded-md border border-white/20">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AyushCompendium;