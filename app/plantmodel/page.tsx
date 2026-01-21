"use client";
import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Stage, 
  useGLTF, 
  Float, 
  PerspectiveCamera, 
  ContactShadows 
} from '@react-three/drei';
import { ExternalLink } from 'lucide-react';

function PlantModel({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <primitive object={scene} scale={1.5} />
    </Float>
  );
}

export default function HerbLibrary() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const plants = [
    { 
      id: 1, 
      name: "Aloe Vera", 
      path: "/PlantsModels/Aloevera.glb",  
      origin: "Arabian Peninsula", 
      desc: "Aloe Vera is widely used in alternative medicine for its thick, translucent gel that treats burns.",  
      light: "Bright Indirect", 
      wiki: "https://en.wikipedia.org/wiki/Aloe_vera"
    },
    { 
      id: 2, 
      name: "Amla", 
      path: "/PlantsModels/amla.glb",  
      origin: "India", 
      desc: "Also known as Indian Gooseberry, Amla is famous for its high Vitamin C content.",  
      light: "Full Sun", 
      wiki: "https://en.wikipedia.org/wiki/Phyllanthus_emblica"
    },
    { 
      id: 3, 
      name: "Tulsi", 
      path: "/PlantsModels/tulsi.glb",  
      origin: "Southeast Asia", 
      desc: "Holy Basil is used for respiratory health and as an adaptogen to reduce stress.",  
      light: "Partial Shade", 
      wiki: "https://en.wikipedia.org/wiki/Ocimum_tenuiflorum"
    },
    { 
      id: 4, 
      name: "Ginger", 
      path: "/PlantsModels/ginger.glb",  
      origin: "Southeast Asia", 
      desc: "Ginger is a flowering plant whose rhizome is widely used as a spice and a folk medicine.",  
      light: "Partial Shade", 
      wiki: "https://en.wikipedia.org/wiki/Ginger"
    },
    { 
      id: 5, 
      name: "Garlic", 
      path: "/PlantsModels/garlic.glb",  
      origin: "Central Asia", 
      desc: "Garlic is used globally for its pungent flavor and heart-health benefits.",  
      light: "Full Sun", 
      wiki: "https://en.wikipedia.org/wiki/Garlic"
    },
    { 
      id: 6, 
      name: "Neem", 
      path: "/PlantsModels/neem.glb",  
      origin: "Indian Subcontinent", 
      desc: "Neem is a natural pesticide and skin healer used in traditional medicine.",  
      light: "Full Sun", 
      wiki: "https://en.wikipedia.org/wiki/Azadirachta_indica"
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 p-6 md:p-12 mt-20 font-sans">
      {/* HEADER SECTION */}
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-4 tracking-tighter">
          Herb Library<span className="text-teal-500">.</span>
        </h1>
        <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light">
          Explore the 3D digital twins of our medicinal herbs. Click and drag to rotate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {plants.map((plant) => (
          <div 
            key={plant.id} 
            className={`group relative bg-slate-50 border border-slate-200 rounded-[2rem] p-4 transition-all duration-500 overflow-hidden shadow-sm
              ${expandedId === plant.id ? "ring-2 ring-teal-500/50 scale-[1.02] shadow-xl" : "hover:border-teal-500/30 hover:shadow-md"}
            `}
          >
            {/* 3D Container */}
            <div className={`w-full cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200/50 transition-all duration-500 ${expandedId === plant.id ? "h-80" : "h-64"}`}>
              <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                <Suspense fallback={null}>
                  <Stage environment="city" intensity={0.5} adjustCamera={true}>
                    <PlantModel modelPath={plant.path} />
                  </Stage>
                  <ContactShadows position={[0, -1, 0]} opacity={0.2} scale={10} blur={2.5} far={4.5} />
                </Suspense>
                <OrbitControls enableZoom={false} makeDefault />
              </Canvas>
            </div>
            
            {/* Base Content */}
            <div className="mt-6 px-2 pb-2">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl font-black tracking-tight text-slate-800 uppercase">
                    {plant.name}
                  </h3>
                  <p className="text-[10px] text-teal-600 uppercase font-black mt-1 tracking-[0.2em]">
                    3D Digital Twin
                  </p>
                </div>
                <button 
                  onClick={() => setExpandedId(expandedId === plant.id ? null : plant.id)}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-widest border
                    ${expandedId === plant.id 
                      ? "bg-slate-800 text-white border-slate-800" 
                      : "bg-white text-slate-800 border-slate-200 hover:border-teal-500 hover:text-teal-600"}
                  `}
                >
                  {expandedId === plant.id ? "Close" : "See More"}
                </button>
              </div>

              {/* EXPANDED DETAIL SECTION */}
              <div className={`grid transition-all duration-500 ease-in-out ${expandedId === plant.id ? "grid-rows-[1fr] opacity-100 mt-8" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="pt-6 border-t border-slate-200">
                    <div className="flex flex-col gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-teal-600 text-[10px] font-black uppercase tracking-widest">Botanical Profile</h4>
                          <p className="text-sm text-slate-600 leading-relaxed italic mt-2">"{plant.desc}"</p>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex-1 p-3 bg-white rounded-xl border border-slate-100">
                            <span className="block text-[8px] text-teal-600 uppercase font-black">Habitat</span>
                            <span className="text-xs text-slate-700">{plant.origin}</span>
                          </div>
                          <div className="flex-1 p-3 bg-white rounded-xl border border-slate-100">
                            <span className="block text-[8px] text-teal-600 uppercase font-black">Light</span>
                            <span className="text-xs text-slate-700">{plant.light}</span>
                          </div>
                        </div>
                      </div>

                      {/* Wikipedia Link Button */}
                      <a 
                        href={plant.wiki} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full py-4 bg-teal-50 text-teal-700 rounded-2xl border border-teal-100 flex items-center justify-center gap-3 font-bold text-xs uppercase tracking-widest hover:bg-teal-100 transition-all group"
                      >
                        <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        Explore on Wikipedia
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}