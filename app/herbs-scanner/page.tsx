"use client";
import React, { useEffect, useRef, useState } from 'react';
import { predictHerb } from '@/app/actions/herb-actions';

export default function HerbScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [prediction, setPrediction] = useState<string>("Initializing...");
  const [confidence, setConfidence] = useState<number>(0);
  const [description, setDescription] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setPrediction("Ready to scan");
        }
      } catch (err) {
        console.error("Camera error:", err);
        setPrediction("Camera access denied");
      }
    }
    startCamera();
  }, []);

  const handleAnalysis = async (imageData: string) => {
    setIsAnalyzing(true);
    setPrediction("AI is analyzing...");
    
    try {
      const result = await predictHerb(imageData);
      setPrediction(result.herb);
      setConfidence(result.confidence);
      setDescription(result.description);
    } catch (error) {
      console.error("Analysis error:", error);
      setPrediction("Error analyzing image");
      setConfidence(0);
      setDescription("Please try again");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCapture = () => {
    if (!videoRef.current || isAnalyzing) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedDataUrl(dataUrl);
    handleAnalysis(dataUrl);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setCapturedDataUrl(base64);
      handleAnalysis(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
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
          Don't know the herb? Bagisa HerbiScan is here for you. <br className="hidden md:block" /> Capture or upload an image to identify.
        </p>
        
        {/* RESPONSIVE SCANNER WINDOW - Improved mt for mobile separation */}
        <div className="relative w-full max-w-[900px] aspect-[3/4] sm:aspect-video rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl backdrop-blur-md mt-4">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover scale-x-[-1]" 
          />
          {capturedDataUrl && (
            <img src={capturedDataUrl} alt="Captured" className="absolute inset-0 w-full h-full object-cover" />
          )}
          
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

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button 
            onClick={handleCapture}
            className="px-8 py-4 bg-teal-500/10 border border-teal-500/30 text-teal-400 backdrop-blur-md rounded-2xl font-black text-xs md:text-sm tracking-[0.3em] hover:bg-teal-500 hover:text-white transition-all active:scale-95 uppercase shadow-2xl"
          >
            Capture Photo
          </button>
          <button 
            onClick={handleUploadClick}
            className="px-8 py-4 bg-white/10 border border-white/20 text-white backdrop-blur-md rounded-2xl font-black text-xs md:text-sm tracking-[0.3em] hover:bg-white hover:text-black transition-all active:scale-95 uppercase shadow-2xl"
          >
            Upload Image
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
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