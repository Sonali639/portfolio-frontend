import React, { useEffect, useState } from 'react';

const CircularLoader = () => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const randomIncrement = Math.floor(Math.random() * 10) + 1;

        if (prev + randomIncrement >= 100) {
          setIsComplete(true);
          clearInterval(interval);
          return 100;
        }

        return Math.min(prev + randomIncrement, 100);
      });
    }, 100); // Update every 100ms

    return () => clearInterval(interval); // Cleanup
  }, []);

  // Keyframes for animation (injected into style)
  const keyframes = `
    @keyframes orbit {
      0% { transform: translateX(-50%) rotate(0deg) translateY(60px) rotate(0deg); }
      100% { transform: translateX(-50%) rotate(360deg) translateY(60px) rotate(-360deg); }
    }

    @keyframes pulse {
      0% { transform: scale(0.8); opacity: 0.3; }
      50% { transform: scale(1.2); opacity: 0.8; }
      100% { transform: scale(1.5); opacity: 0; }
    }
  `;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <style>{keyframes}</style> {/* Injecting keyframes here */}

      {/* Circular Loader */}
      <div className="relative w-32 h-32 text-center">
        {/* Central Circle */}
        <div
          className="absolute w-20 h-20 bg-indigo-500 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex justify-center items-center text-white font-bold text-lg shadow-xl z-10"
        >
          <span>{isComplete ? 'Done!' : `${Math.floor(progress)}%`}</span>
        </div>

        {/* Orbiting Circle */}
        <div
          className="absolute w-5 h-5 bg-indigo-300 rounded-full top-0 left-1/2 transform -translate-x-1/2 animate-orbit z-0"
          style={{
            animation: 'orbit 2s linear infinite',
          }}
        ></div>

        {/* Pulse Ring */}
        <div
          className="absolute w-full h-full border-2 border-indigo-500 rounded-full opacity-0 z-0"
          style={{
            animation: 'pulse 2s ease-out infinite',
          }}
        ></div>
      </div>
    </div>
  );
};

export default CircularLoader;
