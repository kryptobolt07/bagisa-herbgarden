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
      // 1. Load Model and Labels
      const loadedModel = await tf.loadLayersModel('/model/model.json');
      const labelData = await fetch('/model/labels.json').then(res => res.json());
      
      setModel(loadedModel);
      setLabels(labelData);
      setPrediction("Model Ready! Show me a herb.");

      // 2. Start Webcam
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } // Uses back camera on mobile
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    }
    setup();
  }, []);

  const detectFrame = async () => {
    if (model && videoRef.current && videoRef.current.readyState === 4) {
      const video = videoRef.current;

      // 3. Pre-process frame to match MobileNetV2 (224x224)
      const tensor = tf.browser.fromPixels(video)
        .resizeBilinear([224, 224])
        .expandDims(0)
        .div(255.0); // Normalize pixels to [0, 1]

      const predictions = model.predict(tensor) as tf.Tensor;
      const data = await predictions.data();

      // 4. Find the best match
      const maxConfidence = Math.max(...Array.from(data));
      const bestIndex = data.indexOf(maxConfidence);

      setPrediction(labels[bestIndex]);
      setConfidence(Math.round(maxConfidence * 100));

      // Clean up memory
      tensor.dispose();
      predictions.dispose();
    }
    requestAnimationFrame(detectFrame);
  };

  return (
    <div className="flex flex-col items-center p-4 bg-slate-900 min-h-screen text-white">
      <h1 className="text-2xl font-bold mb-4">Herb Scanner AI</h1>
      
      <div className="relative rounded-2xl overflow-hidden border-4 border-green-500 shadow-xl">
        <video 
          ref={videoRef} 
          onLoadedData={detectFrame}
          autoPlay 
          playsInline 
          muted 
          className="w-full max-w-md h-[400px] object-cover"
        />
        <div className="absolute bottom-0 w-full bg-black/60 p-4 text-center">
          <p className="text-xl font-semibold text-green-400">{prediction}</p>
          <p className="text-sm text-gray-300">Confidence: {confidence}%</p>
        </div>
      </div>

      <button 
        onClick={() => window.location.reload()}
        className="mt-8 px-6 py-2 bg-green-600 rounded-full hover:bg-green-700 transition"
      >
        Reset Scanner
      </button>
    </div>
  );
}