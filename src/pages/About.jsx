import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Heart, Target, Zap, Users, Globe, BookOpen,
  Rocket, Code, Briefcase, GraduationCap, MapPin
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  // Hero Animations
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(".hero-text-char",
      { opacity: 0, y: 100, rotateX: -90 },
      { opacity: 1, y: 0, rotateX: 0, stagger: 0.02, duration: 1, ease: "power4.out", delay: 0.2 }
    );

    gsap.to(".floating-shape", {
      y: "random(-20, 20)",
      rotation: "random(-10, 10)",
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

  const milestones = [
    { year: "2023", title: "The Spark", desc: "A simple idea to bridge the gap between theory and practice.", icon: Zap },
    { year: "2024", title: "First Prototype", desc: "Launched our MVP to a closed beta of 100 enthusiastic learners.", icon: Code },
    { year: "2025", title: "Community Growth", desc: "Expanded to 50k+ active students and 200+ expert mentors.", icon: Users },
    { year: "2026", title: "Global Expansion", desc: "Partnering with top tech firms to provide direct career pipelines.", icon: Globe },
  ];

  const values = [
    { title: "Innovation", desc: "Constantly pushing the boundaries of EduTech.", icon: Rocket },
    { title: "Accessibility", desc: "Quality education should be available to everyone.", icon: Heart },
    { title: "Transparency", desc: "Honest feedback, real results, no hidden fees.", icon: BookOpen },
    { title: "Impact", desc: "Focusing on tangible career outcomes, not just certificates.", icon: Target },
  ];

  const team = [
    { name: "Sarah Jenkins", role: "CEO & Founder", img: "https://i.pravatar.cc/300?img=5" },
    { name: "David Chen", role: "CTO", img: "https://i.pravatar.cc/300?img=3" },
    { name: "Elena Rodriguez", role: "Head of Content", img: "https://i.pravatar.cc/300?img=9" },
    { name: "Michael Chang", role: "Lead Instructor", img: "https://i.pravatar.cc/300?img=11" },
  ];

  const stats = [
    { label: "Active Learners", value: "50k+" },
    { label: "Courses Built", value: "120+" },
    { label: "Projects Shipped", value: "5000+" },
    { label: "Countries", value: "120" },
  ];

  return (
    <div ref={containerRef} className="bg-slate-950 text-white overflow-hidden relative selection:bg-cyan-500 selection:text-white">

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] floating-shape" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[100px] floating-shape" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="min-h-screen relative flex flex-col items-center justify-center text-center px-4 overflow-hidden z-10">
        <div className="max-w-5xl mx-auto">
          <div className="overflow-hidden mb-6">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[1.1]">
              {"REIMAGINING".split("").map((char, i) => (
                <span key={i} className="hero-text-char inline-block">{char}</span>
              ))}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                {"THE WORLD LEARNS".split("").map((char, i) => (
                  <span key={i + 100} className="hero-text-char inline-block">{char === " " ? "\u00A0" : char}</span>
                ))}
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light"
          >
            We're not just an EdTech platform. We're a movement to democratize skills and career growth.
          </motion.p>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase">Our Story</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
        </motion.div>
      </section>

      {/* 2. OUR STORY (Timeline) */}
      <section className="py-32 relative bg-slate-900/50 backdrop-blur-sm border-t border-white/5">
        <div className="container mx-auto px-4 z-10 relative">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">Our Journey</h2>
          </ScrollReveal>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-slate-800 md:-translate-x-1/2" />

            <div className="space-y-16">
              {milestones.map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1}>
                  <div className={`flex flex-col md:flex-row gap-8 items-start md:items-center relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-[40px] h-[40px] absolute left-0 md:left-1/2 md:-translate-x-1/2 rounded-full bg-slate-900 border-4 border-slate-800 z-10 flex items-center justify-center">
                      <div className="w-3 h-3 bg-cyan-500 rounded-full" />
                    </div>

                    <div className={`flex-1 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'} w-full`}>
                      <span className="text-sm font-bold text-cyan-500 mb-2 block">{item.year}</span>
                      <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION SECTION */}
      <section className="min-h-[80vh] flex items-center justify-center py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-7xl font-bold leading-tight mb-20 max-w-5xl mx-auto">
              Our Mission Is Not To Sell Courses. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 underline decoration-purple-500/30 underline-offset-8">
                It Is To Build Capability.
              </span>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: SettingsIcon, title: "Personalization", desc: "Learning that adapts to you, not the other way around." },
              { icon: Briefcase, title: "Practical Skills", desc: "Curriculum designed by industry experts for real-world application." },
              { icon: Globe, title: "Global Impact", desc: "Connecting learners across borders to solve big problems." }
            ].map((card, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.2}>
                <div className="p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-purple-500/30 hover:bg-slate-800/80 transition-all duration-300 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300">
                    <card.icon size={32} className="text-slate-400 group-hover:text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                  <p className="text-slate-400">{card.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VALUES SECTION */}
      <section className="py-24 bg-slate-900/30 border-y border-white/5">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Core Values</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                  <val.icon className="w-10 h-10 text-cyan-500 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
                  <p className="text-slate-400 text-sm">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Meet The Team</h2>
              <p className="text-slate-400">The minds behind the mission.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white">{member.name}</h3>
                    <p className="text-cyan-400 font-medium text-sm">{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IMPACT STATS */}
      <section className="py-20 border-t border-white/5 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">{stat.value}</h3>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-32 relative flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-slate-950 -z-10" />
        <ScrollReveal>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Join Us In Transforming Education.</h2>
          <button className="px-10 py-4 bg-white text-slate-900 font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
            Start Your Journey
          </button>
        </ScrollReveal>
      </section>

    </div>
  );
};

// Animation Helper Component
const ScrollReveal = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

// Helper Icon for card
const SettingsIcon = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export default About;
