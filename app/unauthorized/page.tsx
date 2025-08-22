'use client'

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { AlertTriangle, Lock, ArrowLeft, Shield, Eye, EyeOff } from 'lucide-react';

function UnauthorizedPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check if the page was accessed directly (without the redirected parameter)
    const redirected = searchParams.get('redirected');
    if (redirected !== 'true') {
      // If not redirected from an API call, redirect to home
      router.push('/');
      return;
    }

    // Only show the unauthorized page if properly redirected
    setIsVisible(true);
    const glowInterval = setInterval(() => {
      setGlowIntensity(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(glowInterval);
  }, [searchParams, router]);

  const handleGoBack = () => {
    setIsVisible(false);
    setTimeout(() => {
      // In a real app, you'd use router.back() or navigate(-1)
      window.history.back();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      {/* Main content */}
      <div className={`relative z-10 max-w-md w-full transform transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
      }`}>
        
        {/* Warning icon with glow effect */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div 
              className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-50 animate-ping"
              style={{ animationDelay: '0.5s' }}
            ></div>
            <div className="relative bg-gray-800 p-6 rounded-full border-2 border-red-500/30">
              <Lock className="w-16 h-16 text-red-400 mx-auto animate-pulse" />
            </div>
          </div>
        </div>

        {/* Main card */}
        <div className="bg-gray-800/80 backdrop-blur-lg rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
          <div className="text-center space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                Access Denied
              </h1>
              <div className="flex items-center justify-center space-x-2 text-red-400">
                <AlertTriangle className="w-5 h-5" />
                <span className="text-sm font-medium">Unauthorized User</span>
              </div>
            </div>

            {/* Status indicator */}
            <div className="relative">
              <div className="flex items-center justify-center space-x-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                <Shield className="w-6 h-6 text-red-400" />
                <span className="text-red-300 font-medium">Security Protocol Activated</span>
              </div>
            </div>

            {/* Error message */}
            <div className="text-gray-300 space-y-3">
              <p className="leading-relaxed">
                You don't have permission to access this resource. Your attempt has been logged for security purposes.
              </p>
            </div>

            {/* Toggle details */}
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center justify-center space-x-2 text-gray-400 hover:text-gray-300 transition-colors duration-200 mx-auto"
            >
              {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span className="text-sm">
                {showDetails ? 'Hide Details' : 'Show Details'}
              </span>
            </button>

            {/* Collapsible details */}
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
              showDetails ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="bg-gray-900/50 rounded-lg p-4 text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Error Code:</span>
                  <span className="text-red-400 font-mono">401</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Timestamp:</span>
                  <span className="text-gray-300 font-mono">
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Session ID:</span>
                  <span className="text-gray-300 font-mono">
                    {Math.random().toString(36).substr(2, 9)}
                  </span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col space-y-3 pt-4">
              <button
                onClick={handleGoBack}
                className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Go Back</span>
              </button>
              
              {/* <button className="text-gray-400 hover:text-gray-300 text-sm transition-colors duration-200 underline underline-offset-2">
                Contact Administrator
              </button> */}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-xs">
          <p>If you believe this is an error, please contact Sonali Saluja.</p>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="text-white">Loading projects...</div>}>
      <UnauthorizedPage />
    </Suspense>
  );
}
