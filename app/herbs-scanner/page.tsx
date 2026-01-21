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
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isImageUploaded, setIsImageUploaded] = useState(false);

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
    setPreviewImage(dataUrl);
    setCapturedDataUrl(dataUrl);
    setIsImageUploaded(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPreviewImage(base64);
      setCapturedDataUrl(base64);
      setIsImageUploaded(true);
      // Reset file input to allow selecting the same file again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (capturedDataUrl) {
      handleAnalysis(capturedDataUrl);
    }
  };

  const handleReset = () => {
    setPreviewImage(null);
    setCapturedDataUrl(null);
    setIsImageUploaded(false);
    setPrediction("Ready to scan");
    setConfidence(0);
    setDescription("");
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
            className={`w-full h-full object-cover scale-x-[-1] ${previewImage ? 'opacity-0' : 'opacity-100'}`}
          />
          {previewImage && (
            <img 
              src={previewImage} 
              alt="Preview" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          
          <div className="absolute inset-0 pointer-events-none border-t-2 border-teal-400/50 animate-scan shadow-[0_-10px_30px_rgba(48,213,200,0.5)]"></div>

          {/* RESULTS BAR */}
          <div className="absolute bottom-0 w-full bg-black/90 backdrop-blur-2xl px-6 py-6 md:px-8 md:py-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
              <div className="flex-1 min-w-0">
                <span className="text-[10px] md:text-[11px] text-teal-400 font-black uppercase tracking-[0.2em] mb-1">Herb Identified</span>
                <p className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">{prediction}</p>
                {description && (
                  <p className="text-sm text-stone-300 leading-relaxed">{description}</p>
                )}
              </div>
              
              <div className="w-full sm:w-48 lg:w-56 mt-4 sm:mt-0">
                <div className="flex justify-between w-full mb-2">
                  <span className="text-[10px] md:text-[11px] text-stone-400 uppercase font-bold tracking-widest">Confidence</span>
                  <span className="text-xs md:text-sm text-white font-bold">{confidence}%</span>
                </div>
                <div className="w-full bg-white/10 h-2 md:h-2.5 rounded-full overflow-hidden mb-3">
                  <div 
                    className="bg-teal-400 h-full transition-all duration-700 ease-out" 
                    style={{ width: `${confidence}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          {!isImageUploaded ? (
            <>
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
            </>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className={`px-8 py-4 rounded-2xl font-black text-xs md:text-sm tracking-[0.3em] transition-all active:scale-95 uppercase shadow-2xl flex-1 flex items-center justify-center gap-2
                  ${isAnalyzing 
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30 cursor-not-allowed' 
                    : 'bg-teal-500/10 hover:bg-teal-500/30 text-teal-400 hover:text-white border border-teal-500/30 hover:border-teal-400/50'}
                `}
              >
                {isAnalyzing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Analyze Image
                  </>
                )}
              </button>
              <button 
                onClick={handleReset}
                className="px-6 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-2xl font-black text-xs md:text-sm tracking-[0.3em] transition-all active:scale-95 uppercase shadow-2xl"
              >
                <svg className="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retake
              </button>
            </div>
          )}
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