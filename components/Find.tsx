
import React, { useState, useEffect } from 'react';
import { findNearbySalons } from '../services/geminiService';
import { Salon } from '../types';

interface FindProps {
  salons: Salon[];
  setSalons: (salons: Salon[]) => void;
}

const Find: React.FC<FindProps> = ({ salons, setSalons }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSalons = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!navigator.geolocation) {
        throw new Error("Location access is required to find salons.");
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const result = await findNearbySalons(latitude, longitude);
          setSalons(result);
          setLoading(false);
        },
        (err) => {
          setError("Please enable location services to see professional salons near you.");
          setLoading(false);
        },
        { timeout: 10000 }
      );
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (salons.length === 0) {
      fetchSalons();
    }
  }, []);

  return (
    <div className="p-6 pb-28 w-full max-w-md mx-auto">
      <header className="mb-10 flex justify-between items-end animate-slide-up">
        <div>
          <h2 className="text-3xl font-serif text-gray-900 italic">Nearby Salons</h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1">Discovering top pros in your area</p>
        </div>
        <button 
          onClick={fetchSalons}
          disabled={loading}
          className="w-10 h-10 bg-white border border-gray-100 rounded-full shadow-sm flex items-center justify-center text-gray-500 active:rotate-180 transition-transform duration-500 disabled:opacity-50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
        </button>
      </header>

      {loading && (
        <div className="flex flex-col items-center justify-center h-80 animate-pop">
          <div className="relative w-16 h-16 mb-6">
            <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-gray-900 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-gray-900 font-serif italic text-lg text-center">Gathering the best local spots for you...</p>
        </div>
      )}

      {error && (
        <div className="animate-pop bg-red-50 text-red-600 p-6 rounded-[2.5rem] border border-red-100 text-center text-sm font-medium">
          {error}
        </div>
      )}

      {!loading && salons.length > 0 && (
        <div className="space-y-6">
          {salons.map((salon, index) => (
            <div 
              key={index} 
              className={`animate-slide-up bg-white rounded-[2.5rem] border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-8 transition-all hover:-translate-y-1 hover:shadow-md active:scale-[0.98] group stagger-${(index % 4) + 1}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-baseline space-x-3">
                  <span className="text-2xl font-serif italic text-gray-300">{(index + 1)}.</span>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{salon.name}</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-6 text-yellow-500 text-lg">★</span>
                  <span className="font-medium">{salon.rating || "No rating available"}</span>
                </div>

                <div className="flex items-center text-sm text-gray-600">
                  <span className="w-6 mt-0.5 opacity-50">📞</span>
                  <span className="font-medium">{salon.phone}</span>
                </div>

                <div className="flex items-start text-sm text-gray-600">
                  <span className="w-6 mt-0.5 opacity-50">📍</span>
                  <span className="font-medium line-clamp-2">{salon.address}</span>
                </div>

                {salon.hours && salon.hours !== "Not available" && (
                  <div className="flex items-start text-sm text-gray-400">
                    <span className="w-6 mt-0.5 opacity-30">🕒</span>
                    <span className="text-xs">{salon.hours}</span>
                  </div>
                )}

                {salon.priceEstimate && salon.priceEstimate !== "Price not listed" && salon.priceEstimate !== "Not available" && (
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center">
                    <span className="text-[10px] font-bold text-pink-600 uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full">
                      {salon.priceEstimate}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && salons.length === 0 && !error && (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-gray-200 animate-slide-up">
          <div className="text-5xl mb-6 opacity-10">📍</div>
          <p className="text-gray-400 font-serif italic px-6">Tap the refresh button to find professional techs near you.</p>
        </div>
      )}
    </div>
  );
};

export default Find;
