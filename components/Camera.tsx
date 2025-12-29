
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { analyzeNailImage } from '../services/geminiService';

const Camera: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [flash, setFlash] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fix: Use useEffect to safely attach stream to video element
  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.onloadedmetadata = () => {
        videoRef.current?.play().catch(e => console.error("Video play failed:", e));
      };
    }
  }, [stream]);

  const startCamera = async () => {
    try {
      // Trying environment first, fallback to basic video if it fails
      const constraints = { 
        video: { 
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      };
      const s = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(s);
      setAnalysis(null);
      setCapturedImage(null);
    } catch (err) {
      console.error("Camera Error:", err);
      // Fallback for desktop or blocked environment camera
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(fallbackStream);
      } catch (fallbackErr) {
        alert("Camera access is needed, gorgeous! Please check your browser permissions.");
      }
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  const toggleFlash = async () => {
    if (!stream) return;
    const track = stream.getVideoTracks()[0];
    const newState = !flash;
    try {
      // Torch only works on supported mobile browsers
      await track.applyConstraints({ advanced: [{ torch: newState }] } as any);
      setFlash(newState);
    } catch (e) {
      console.warn("Flash/Torch not supported");
      alert("Flash not available on this device, honey.");
    }
  };

  const capture = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Use video dimensions for high quality
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const base64 = dataUrl.split(',')[1];
        
        stopCamera();
        setCapturedImage(dataUrl);
        setLoading(true);
        
        try {
          const result = await analyzeNailImage(base64);
          setAnalysis(result);
        } catch (error) {
          setAnalysis("Oops, something went wrong with the scan. Let's try again, sweetie!");
        } finally {
          setLoading(false);
        }
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUrl = reader.result as string;
        const base64 = dataUrl.split(',')[1];
        if (stream) stopCamera();
        setCapturedImage(dataUrl);
        setLoading(true);
        try {
          const result = await analyzeNailImage(base64);
          setAnalysis(result);
        } catch (error) {
          setAnalysis("I couldn't quite see those nails. Can you upload a clearer one, honey?");
        } finally {
          setLoading(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const resetToChoice = () => {
    setCapturedImage(null);
    setAnalysis(null);
    stopCamera();
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setAnalysis(null);
    startCamera();
  };

  useEffect(() => { 
    return () => stopCamera(); 
  }, [stopCamera]);

  return (
    <div className="p-6 pb-32 animate-slide-up w-full max-w-md mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-serif text-gray-900 italic">Nail Scan AI</h2>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Professional analysis in seconds</p>
      </header>

      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />

      {!stream && !capturedImage && (
        <div className="animate-pop flex flex-col items-center justify-center h-[60vh] border border-gray-100 rounded-[3rem] bg-white shadow-sm px-6 text-center">
          <div className="w-20 h-20 bg-pink-50 rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner">📸</div>
          <p className="text-gray-900 font-serif italic text-xl mb-2">Show me your nails</p>
          <p className="text-gray-400 text-xs mb-8">Take a photo for health check & design ideas.</p>
          <div className="flex flex-col space-y-3 w-full max-w-[200px]">
            <button onClick={startCamera} className="bg-pink-600 text-white py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-pink-100 active:scale-95 transition-all">Open Camera</button>
            <button onClick={() => fileInputRef.current?.click()} className="bg-white text-gray-700 border border-gray-200 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest active:scale-95 transition-all">Upload Photo</button>
          </div>
        </div>
      )}

      {stream && (
        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-black aspect-[3/4] border-8 border-white animate-pop">
          {/* Added muted and playsInline for better mobile support */}
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover" 
          />
          <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
            <button onClick={toggleFlash} className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md ${flash ? 'bg-yellow-400 text-black' : 'bg-black/30 text-white'}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </button>
            <button onClick={stopCamera} className="w-10 h-10 bg-black/30 backdrop-blur-md text-white rounded-full flex items-center justify-center">✕</button>
          </div>
          <div className="absolute bottom-10 left-0 right-0 flex justify-center items-center">
            <button onClick={capture} className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full p-1.5 active:scale-90 transition-transform">
              <div className="w-full h-full bg-white rounded-full border-4 border-pink-100"></div>
            </button>
          </div>
        </div>
      )}

      {capturedImage && (
        <div className="animate-slide-up">
          <div className="rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white mb-6 aspect-[4/5] bg-gray-900 flex items-center justify-center">
            <img 
              src={capturedImage} 
              alt="Captured" 
              className="w-full h-full object-contain" 
            />
          </div>
          
          <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm min-h-[200px]">
            {loading ? (
              <div className="flex flex-col items-center py-10">
                <div className="w-12 h-12 border-4 border-pink-100 border-t-pink-600 rounded-full animate-spin mb-4"></div>
                <p className="text-gray-400 font-serif italic text-sm">Consulting with Sparkle...</p>
              </div>
            ) : (
              <div className="animate-pop">
                <h3 className="text-pink-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 flex items-center">Sparkle's Report <span className="ml-3 flex-1 h-[1px] bg-pink-50"></span></h3>
                <div className="text-gray-700 leading-relaxed text-sm whitespace-pre-wrap font-medium">
                  {analysis}
                </div>
                
                <div className="mt-8 flex flex-col space-y-3">
                  <button 
                    onClick={handleRetake} 
                    className="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl shadow-pink-100 active:scale-95 transition-all"
                  >
                    Retake Photo
                  </button>
                  <button 
                    onClick={resetToChoice} 
                    className="w-full py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-gray-100 active:scale-95 transition-all"
                  >
                    New Upload or Camera
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default Camera;
