'use client';

import React, { useState, useEffect } from 'react';
import { Home, ArrowLeft} from 'lucide-react';

export default function NotFound() {
  const [glitchText, setGlitchText] = useState('404');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e:any) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const glitchChars = ['4', '0', '4', '▓', '░', '█', '▒'];
      const randomGlitch = Array.from({length: 3}, () => 
        glitchChars[Math.floor(Math.random() * glitchChars.length)]
      ).join('');
      
      setGlitchText(randomGlitch);
      
      setTimeout(() => setGlitchText('404'), 150);
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);



  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden relative">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" 
             style={{
               backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`,
               transition: 'background-image 0.1s ease-out'
             }}>
        </div>
        <div className="grid grid-cols-12 gap-4 h-full">
          {Array.from({length: 144}).map((_, i) => (
            <div key={i} className="border border-gray-800 animate-pulse" 
                 style={{animationDelay: `${i * 0.1}s`, animationDuration: '4s'}}></div>
          ))}
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {Array.from({length: 20}).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-ping opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Main 404 content */}
        <div className="text-center mb-16">
          {/* Glitch 404 text */}
          <div className="mb-8 relative">
            <h1 className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent select-none">
              {glitchText}
            </h1>
            <div className="absolute inset-0 text-9xl md:text-[12rem] font-bold text-red-500 opacity-20 animate-pulse">
              404
            </div>
          </div>

          {/* Error message */}
          <div className="space-y-4 mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-100">
              Page Not Found
            </h2>
            <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
              The admin page you're looking for has been moved, deleted, or doesn't exist in the system.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg transition-all duration-300 hover:scale-105 group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              Go Back
            </button>
            
            <button 
              onClick={() => window.location.href = '/'}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 hover:scale-105 group shadow-lg shadow-blue-600/25"
            >
              <Home size={18} className="group-hover:scale-110 transition-transform" />
              Admin Dashboard
            </button>
          </div>
        </div>
 

        {/* Error code display */}
        <div className="absolute bottom-8 right-8 text-xs font-mono text-gray-600 bg-gray-800/50 px-3 py-2 rounded border border-gray-700 backdrop-blur-sm">
          ERROR_CODE: 404_PAGE_NOT_FOUND
        </div>
      </div>

      {/* Subtle scan line effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/20 to-transparent animate-pulse"></div>
      </div>
    </div>
  );
}