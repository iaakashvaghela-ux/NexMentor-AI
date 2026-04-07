import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Globe, Rocket, Shield, Users, ArrowRight, Activity, Zap, Layers, Code, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Vision = () => {
  const containerRef = useRef(null);
  const heroTextRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Hero Text Animation
    const heroChars = heroTextRef.current.querySelectorAll('.char');
    gsap.fromTo(heroChars,
      { opacity: 0, y: 100, rotateX: -90 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.02,
        duration: 1,
        ease: "power4.out",
        delay: 0.5
      }
    );

    // Initial Floating Orbs Animation
    gsap.to(".floating-orb", {
      y: "random(-20, 20)",
      x: "random(-20, 20)",
      duration: "random(2, 4)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Parallax Effect for Background Elements
  const yBg1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const yBg2 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

  const problemStatements = [
    { title: "Static Learning", desc: "One-size-fits-all content that ignores individual pace." },
    { title: "Zero Feedback", desc: "Watching videos without real-time correction or guidance." },
    { title: "Skill Gap", desc: "No direct pipeline from learning to actual industry income." },
  ];

  const visionCards = [
    { icon: Cpu, title: "AI-Driven Adaptation", desc: "Real-time curriculum adjustment based on your cognitive load and performance." },
    { icon: Rocket, title: "Income Pipeline", desc: "Direct integration with freelance marketplaces. Learn, build, earn." },
    { icon: Users, title: "Global Collaboration", desc: "Live peer rooms with AI moderation for instant project feedback." },
  ];

  const counters = [
    { label: "Students Empowered", value: "50k+" },
    { label: "Skills Mastered", value: "1.2M" },
    { label: "Income Generated", value: "$5M+" },
    { label: "Countries Reached", value: "120" },
  ];

  return (
    <div ref={containerRef} className="bg-slate-950 text-white overflow-hidden relative selection:bg-cyan-500 selection:text-white">

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Background Particles (Animated via CSS/SVG) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] top-[-100px] left-[-100px] floating-orb" />
        <div className="absolute w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] bottom-[-50px] right-[-50px] floating-orb" />
        <div className="absolute w-[300px] h-[300px] bg-pink-600/10 rounded-full blur-[80px] top-[40%] left-[60%] floating-orb" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="min-h-screen relative flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="relative z-10 max-w-5xl mx-auto">
          <div ref={heroTextRef} className="overflow-hidden mb-6">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[1.1] text-slate-500/50">
              {"WE ARE NOT BUILDING".split("").map((char, i) => (
                <span key={i} className="char inline-block">{char === " " ? "\u00A0" : char}</span>
              ))}
              <br />
              <span className="text-white bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                {"COURSES".split("").map((char, i) => (
                  <span key={i + 100} className="char inline-block">{char}</span>
                ))}
              </span>
            </h1>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[1.1] text-slate-500/50 mt-2">
              {"WE ARE BUILDING".split("").map((char, i) => (
                <span key={i + 200} className="char inline-block">{char === " " ? "\u00A0" : char}</span>
              ))}
              <br />
              <span className="text-white">
                {"FUTURES".split("").map((char, i) => (
                  <span key={i + 300} className="char inline-block">{char}</span>
                ))}
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light"
          >
            The education system is broken. We're here to reboot it.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
        </motion.div>
      </section>

      {/* 2. THE PROBLEM SECTION */}
      <section className="min-h-screen relative flex items-center py-20 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <ScrollTriggerWrapper>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-red-500">The Old Way</span> <br />
                Has Failed You.
              </h2>
            </ScrollTriggerWrapper>

            <div className="space-y-8">
              {problemStatements.map((item, idx) => (
                <ScrollTriggerWrapper key={idx} delay={idx * 0.1}>
                  <div className="group flex items-start gap-4 p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                      <XIcon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                </ScrollTriggerWrapper>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] hidden lg:block">
            <motion.div style={{ y: yBg1 }} className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full border border-white/10 rounded-3xl overflow-hidden bg-slate-800/50 p-8 backdrop-blur-md">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent pointer-events-none" />
                {/* Abstract Failure UI */}
                <div className="space-y-4 opacity-50 grayscale">
                  <div className="h-8 w-3/4 bg-slate-700 rounded animate-pulse" />
                  <div className="h-32 w-full bg-slate-700/50 rounded flex items-center justify-center border-2 border-dashed border-slate-600">
                    <span className="text-slate-500">Video Player (Buffering...)</span>
                  </div>
                  <div className="h-4 w-1/2 bg-slate-700 rounded" />
                  <div className="h-4 w-full bg-slate-700 rounded" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-red-500/20 backdrop-blur-xl border border-red-500/50 px-8 py-4 rounded-full text-red-200 font-mono font-bold rotate-[-12deg] text-2xl shadow-xl">
                    SYSTEM ERROR: OUTDATED
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. OUR RADICAL VISION */}
      <section className="min-h-screen py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950 -z-10" />

        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <ScrollTriggerWrapper>
              <h2 className="text-4xl md:text-7xl font-bold mb-6">
                Our Radical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Vision</span>
              </h2>
              <p className="text-xl text-slate-400">
                Forget passive watching. Welcome to active, adaptive, AI-driven evolution.
              </p>
            </ScrollTriggerWrapper>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {visionCards.map((card, idx) => (
              <ScrollTriggerWrapper key={idx} delay={idx * 0.2}>
                <div className="group h-full p-8 rounded-3xl bg-slate-900/50 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-500">
                      <card.icon size={32} className="text-slate-300 group-hover:text-cyan-400 transition-colors" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{card.title}</h3>
                    <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">{card.desc}</p>
                  </div>
                </div>
              </ScrollTriggerWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE FUTURE SECTION */}
      <section className="min-h-screen flex items-center py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <ScrollTriggerWrapper>
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900/80 backdrop-blur-xl p-6 md:p-10 transform hover:scale-[1.02] transition-transform duration-500">
                  {/* Mock Dashboard UI */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600" />
                      <div>
                        <div className="h-3 w-32 bg-slate-700 rounded mb-2" />
                        <div className="h-2 w-20 bg-slate-800 rounded" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-800" />
                      <div className="w-8 h-8 rounded-full bg-slate-800" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <Activity className="text-green-400 mb-2" />
                      <div className="text-2xl font-bold text-white mb-1">98%</div>
                      <div className="text-xs text-slate-500">Optimization</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <Zap className="text-yellow-400 mb-2" />
                      <div className="text-2xl font-bold text-white mb-1">2.4x</div>
                      <div className="text-xs text-slate-500">Learning Speed</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-slate-400 mb-1">
                      <span>Current Module: Neural Networks</span>
                      <span className="text-cyan-400">In Progress</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        whileInView={{ width: "75%" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-purple-600"
                      />
                    </div>
                  </div>
                </div>
              </ScrollTriggerWrapper>
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <ScrollTriggerWrapper>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-bold mb-4">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  LIVE PREVIEW
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Your Future Dashboard
                </h2>
                <p className="text-xl text-slate-400 leading-relaxed mb-8">
                  Visualize your cognitive growth with our proprietary tracking engine. It doesn't just track completion—it tracks <span className="text-white font-bold">mastery, retention, and application.</span>
                </p>
                <ul className="space-y-4">
                  {["Real-time Skill Graph", "Peer Benchmarking", "Predictive Career Pathing"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-lg text-slate-300">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Layers size={14} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollTriggerWrapper>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EMOTIONAL STATEMENT */}
      <section className="min-h-screen flex items-center justify-center bg-black relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-black pointer-events-none" />
        <div className="container mx-auto px-4 text-center max-w-5xl">
          <ScrollTriggerWrapper>
            <h2 className="text-4xl md:text-7xl font-black leading-tight tracking-tight">
              <span className="text-white">EDUCATION SHOULD</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500">
                GUARANTEE GROWTH.
              </span>
              <br />
              <span className="text-slate-600 block text-3xl md:text-5xl mt-4 font-bold">
                NOT JUST CERTIFICATES.
              </span>
            </h2>
          </ScrollTriggerWrapper>
        </div>
      </section>

      {/* 6. GLOBAL IMPACT */}
      <section className="py-32 relative bg-slate-950 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {counters.map((item, idx) => (
              <ScrollTriggerWrapper key={idx} delay={idx * 0.1}>
                <div className="space-y-2">
                  <div className="text-4xl md:text-6xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-600">
                    {item.value}
                  </div>
                  <div className="text-sm md:text-base text-cyan-500 font-bold uppercase tracking-widest">
                    {item.label}
                  </div>
                </div>
              </ScrollTriggerWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-indigo-950" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px]"
        />

        <div className="relative z-10 text-center px-4">
          <ScrollTriggerWrapper>
            <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter text-white">
              READY TO <br /> EVOLVE?
            </h2>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-6 bg-white text-black text-xl font-bold rounded-full overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Join The Learning Revolution
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </Link>
          </ScrollTriggerWrapper>
        </div>
      </section>

    </div>
  );
};

// Simple Wrapper for Scroll Reveal
const ScrollTriggerWrapper = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

// Helper Icon
const XIcon = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
);

export default Vision;
