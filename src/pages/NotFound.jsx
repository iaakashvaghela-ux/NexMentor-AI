import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const NotFound = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'bounce.out' });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

      <div className="text-center z-10 p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl">
        <h1 ref={titleRef} className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4 block">404</h1>
        <p className="text-2xl font-bold text-white mb-2">Oops! Page not found.</p>
        <p className="text-slate-400 mb-8 max-w-sm">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <Link to="/" className="inline-block px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all">
          Back to Home
        </Link>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-slate-900 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px] animate-pulse delay-700" />
      </div>
    </div>
  );
};

export default NotFound;
