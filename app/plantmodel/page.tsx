"use client";
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Stage, 
  useGLTF, 
  Float, 
  PerspectiveCamera, 
  ContactShadows 
} from '@react-three/drei';

// Helper component for loading models
function PlantModel({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <primitive object={scene} scale={1.5} />
    </Float>
  );
}

export default function HerbLibrary() {
  const plants = [
    { name: "Aloe Vera", path: "/PlantsModels/Aloevera.glb" },
    { name: "Amla", path: "/PlantsModels/amla.glb" },
    { name: "Tulsi", path: "/PlantsModels/tulsi.glb" },
    { name: "Ginger", path: "/PlantsModels/ginger.glb" },
    { name: "Garlic", path: "/PlantsModels/garlic.glb" },
    { name: "Neem", path: "/PlantsModels/neem.glb" },
    { name: "Nagkesar", path: "/PlantsModels/nagkesar.glb" },
    { name: "Bacopa", path: "/PlantsModels/bacopa.glb" },
    { name: "Kapur", path: "/PlantsModels/kapur.glb" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8 mt-20">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl font-extrabold text-green-400 mb-4 tracking-tight">
          Bagisa Herb Library
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Explore the 3D digital twins of our medicinal herbs. Click and drag to rotate.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plants.map((plant, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white/5 border border-white/10 rounded-3xl p-4 backdrop-blur-xl hover:border-green-500/50 transition-all shadow-2xl"
          >
            {/* 3D Container */}
            <div className="h-64 w-full cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden bg-gradient-to-b from-transparent to-black/20">
              <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                
                {/* FIX: Fallback must be null (or a 3D component). 
                   HTML <div> tags cause the "Not part of THREE namespace" error here.
                */}
                <Suspense fallback={null}>
                  <Stage environment="forest" intensity={0.6} adjustCamera={true}>
                    <PlantModel modelPath={plant.path} />
                  </Stage>
                  <ContactShadows 
                    position={[0, -1, 0]} 
                    opacity={0.4} 
                    scale={10} 
                    blur={2} 
                    far={4.5} 
                  />
                </Suspense>
                
                <OrbitControls enableZoom={false} makeDefault />
              </Canvas>
            </div>
            
            {/* Text Content */}
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold tracking-wide group-hover:text-green-400 transition-colors">
                {plant.name}
              </h3>
              <p className="text-xs text-green-500/70 uppercase font-semibold mt-1 tracking-widest">
                3D Digital Twin
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}