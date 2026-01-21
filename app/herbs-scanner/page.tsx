"use client";
import React, { useEffect, useRef, useState } from 'react';
import * as tf from '@tensorflow/tfjs';

export default function HerbScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [labels, setLabels] = useState<string[]>([]);
  const [prediction, setPrediction] = useState<string>("Initializing...");
  const [confidence, setConfidence] = useState<number>(0);

  useEffect(() => {
    async function setup() {
      try {
        const loadedModel = await tf.loadLayersModel('/model/model.json');
        const labelData = await fetch('/model/labels.json').then(res => res.json());
        
        setModel(loadedModel);
        setLabels(labelData);
        setPrediction("Ready to scan!");

        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        console.error("Setup error:", err);
        setPrediction("Error loading camera/model");
      }
    }
    setup();
  }, []);

  const detectFrame = async () => {
    if (model && videoRef.current && videoRef.current.readyState === 4) {
      const video = videoRef.current;
      const tensor = tf.browser.fromPixels(video)
        .resizeBilinear([224, 224])
        .expandDims(0)
        .div(255.0);

      const predictions = model.predict(tensor) as tf.Tensor;
      const data = await predictions.data();

      const maxConfidence = Math.max(...Array.from(data));
      const bestIndex = data.indexOf(maxConfidence);

      if (maxConfidence > 0.3) {
        setPrediction(labels[bestIndex]);
        setConfidence(Math.round(maxConfidence * 100));
      }

      tensor.dispose();
      predictions.dispose();
    }
    requestAnimationFrame(detectFrame);
  };

  return (
    <div 
      className="relative flex flex-col items-center p-6 md:p-8 min-h-screen text-white bg-cover bg-fixed bg-center bg-no-repeat overflow-x-hidden"
      style={{ backgroundImage: "url('/images/download.jpeg')" }} 
    >
      <div className="absolute inset-0 bg-black/75 z-0"></div>

      {/* Increased mt-20 for mobile to give the notch/header breathing room */}
      <div className="relative z-10 flex flex-col items-center mt-20 sm:mt-24 md:mt-32 w-full max-w-5xl text-center">
        
        {/* RESPONSIVE HEADING - Slightly smaller on mobile to prevent overflow */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white mb-6 tracking-tighter leading-none">
          HerbiScan<span className="text-teal-400">.</span>
        </h1>

        {/* RESPONSIVE SUBTEXT - Increased mb for mobile spacing */}
        <p className="text-base sm:text-lg md:text-xl text-stone-300 mb-12 md:mb-16 max-w-2xl px-4 leading-relaxed font-medium tracking-tight" style={{ fontFamily: "'Saira', sans-serif" }}>
          Don't know the herb? Bagisa HerbiScan is here for you. <br className="hidden md:block" /> Just point your camera!
        </p>
        
        {/* RESPONSIVE SCANNER WINDOW - Improved mt for mobile separation */}
        <div className="relative w-full max-w-[900px] aspect-[3/4] sm:aspect-video rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl backdrop-blur-md mt-4">
          <video 
            ref={videoRef} 
            onLoadedData={detectFrame}
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover scale-x-[-1]" 
          />
          
          <div className="absolute inset-0 pointer-events-none border-t-2 border-teal-400/50 animate-scan shadow-[0_-10px_30px_rgba(48,213,200,0.5)]"></div>

          {/* RESULTS BAR */}
          <div className="absolute bottom-0 w-full bg-black/80 backdrop-blur-2xl px-6 py-8 md:px-10 md:py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="text-[10px] md:text-[11px] text-teal-400 font-black uppercase tracking-[0.2em] mb-2">Herb Identified</span>
              <p className="text-2xl md:text-4xl font-bold tracking-tight text-white">{prediction}</p>
            </div>
            
            <div className="flex flex-col items-center sm:items-end w-full sm:w-48 lg:w-64">
                <div className="flex justify-between w-full mb-3">
                  <span className="text-[10px] md:text-[11px] text-stone-400 uppercase font-bold tracking-widest">Confidence Score</span>
                  <span className="text-xs md:text-sm text-white font-bold">{confidence}%</span>
                </div>
                <div className="w-full bg-white/10 h-2 md:h-3 rounded-full overflow-hidden">
                <div 
                  className="bg-teal-400 h-full transition-all duration-700 ease-out" 
                  style={{ width: `${confidence}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* ACTION BUTTON - Increased mt for mobile */}
        <button 
          onClick={() => window.location.reload()}
          className="mt-16 md:mt-24 px-10 md:px-16 py-5 md:py-6 bg-teal-500/10 border border-teal-500/30 text-teal-400 backdrop-blur-md rounded-2xl font-black text-xs md:text-sm tracking-[0.3em] hover:bg-teal-500 hover:text-white transition-all active:scale-95 uppercase shadow-2xl mb-10"
        >
          Reset Scanner
        </button>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Saira:wght@400;600&display=swap');

        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          position: absolute;
          width: 100%;
          animation: scan 3s linear infinite;
        }
      `}</style>
    </div>
  );
}