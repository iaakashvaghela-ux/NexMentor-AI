import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const LoadingScreen = ({ onComplete }) => {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);
  const percentageRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [currentQuote, setCurrentQuote] = useState(0);

  const quotes = [
    "Education is evolving.",
    "Skills matter more than degrees.",
    "Learning should adapt to you.",
    "Building your future..."
  ];

  useEffect(() => {
    // Quote Rotation
    const quoteInterval = setInterval(() => {
      gsap.to(".quote-text", {
        opacity: 0,
        y: -10,
        duration: 0.3,
        onComplete: () => {
          setCurrentQuote((prev) => (prev + 1) % quotes.length);
          gsap.fromTo(".quote-text",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.3 }
          );
        }
      });
    }, 1500);

    const tl = gsap.timeline({
      onComplete: () => {
        clearInterval(quoteInterval);
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "expo.inOut",
          onComplete: onComplete
        });
      }
    });

    // Initial State
    gsap.set(logoRef.current, { scale: 0.8, opacity: 0 });
    gsap.set(textRef.current, { y: 20, opacity: 0 });

    // 1. Logo Reveal (Scale & Glow)
    tl.to(logoRef.current, {
      scale: 1,
      opacity: 1,
      duration: 1.5,
      ease: "power4.out"
    })
      .to(logoRef.current, {
        filter: "drop-shadow(0 0 30px rgba(6,182,212,0.5))",
        duration: 1,
        yoyo: true,
        repeat: 3
      }, "-=1");

    // 2. Text Reveal (Staggered)
    tl.to(textRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, "-=1.2");

    // 3. Progress Animation (Counter & Bar)
    const updateProgress = { val: 0 };
    tl.to(updateProgress, {
      val: 100,
      duration: 4, // Slightly longer to allow reading quotes
      ease: "power2.inOut",
      onUpdate: () => {
        setProgress(Math.round(updateProgress.val));
        if (progressRef.current) {
          progressRef.current.style.width = `${updateProgress.val}%`;
        }
      }
    }, "-=1.5");

    // Background Particles Animation
    gsap.to(".loading-particle", {
      y: "random(-100, 100)",
      x: "random(-100, 100)",
      scale: "random(0.5, 1.5)",
      opacity: "random(0.3, 0.7)",
      duration: "random(2, 4)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.1
    });

    return () => {
      tl.kill();
      clearInterval(quoteInterval);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950/40 via-slate-950 to-black pointer-events-none" />
      <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="loading-particle absolute bg-cyan-500/20 rounded-full blur-xl"
          style={{
            width: Math.random() * 100 + 50 + 'px',
            height: Math.random() * 100 + 50 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%'
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-8">
        {/* Animated Logo */}
        <div ref={logoRef} className="mb-12 relative">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/20">
            <span className="text-6xl font-black text-white">F</span>
          </div>
          <div className="absolute inset-0 rounded-3xl bg-cyan-400 blur-2xl opacity-40 -z-10 animate-pulse" />
        </div>

        {/* Tagline */}
        <div ref={textRef} className="text-center mb-12 h-16">
          <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">FutureEd</h2>
          <p className="quote-text text-cyan-400 text-sm tracking-widest uppercase font-medium">
            {quotes[currentQuote]}
          </p>
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-full relative">
          <div className="flex justify-between text-xs font-mono font-bold text-cyan-500 mb-2">
            <span>LOADING SYSTEM</span>
            <span ref={percentageRef}>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]"
              style={{ width: '0%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
