import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Play, TrendingUp, Users, BookOpen, Star, ArrowRight,
  Zap, Code, Globe, Shield, CheckCircle, Smartphone,
  Cpu, Layers, Rocket, Target, Award, Clock
} from 'lucide-react';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Hero Animation
  useEffect(() => {
    const tl = gsap.timeline();

    // Staggered Text Reveal
    tl.fromTo(".hero-char",
      { y: 100, opacity: 0, rotateX: -90 },
      { y: 0, opacity: 1, rotateX: 0, stagger: 0.02, duration: 1, ease: "power4.out", delay: 0.5 }
    )
      .fromTo(".hero-sub",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(".hero-btn",
        { y: 20, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: "back.out(1.7)" },
        "-=0.5"
      );

    // Initial Floating Blobs
    gsap.to(".floating-blob", {
      y: "random(-50, 50)",
      x: "random(-50, 50)",
      scale: "random(0.9, 1.1)",
      rotation: "random(-20, 20)",
      duration: "random(5, 10)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.5
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Parallax Background
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  // Data
  const stats = [
    { label: "Active Learners", value: "50k+", icon: Users, color: "text-blue-400" },
    { label: "Skills Mastered", value: "1.2M", icon: Zap, color: "text-yellow-400" },
    { label: "Projects Built", value: "5k+", icon: Code, color: "text-purple-400" },
    { label: "Income Generated", value: "$5M+", icon: TrendingUp, color: "text-green-400" },
  ];

  const features = [
    { title: "AI Adaptive Learning", desc: "Curriculum that evolves with your performance.", icon: Cpu },
    { title: "Skill-to-Income", desc: "Direct pipeline to freelance gigs and jobs.", icon: Target },
    { title: "Real-Time Tracking", desc: "Visualize your mastery, not just completion.", icon: Layers },
    { title: "Portfolio Builder", desc: "Auto-generate case studies from your code.", icon: Globe },
    { title: "Community Hub", desc: "Code with peers in live collaboration rooms.", icon: Users },
    { title: "AI Mentor", desc: "24/7 instant feedback on your code and designs.", icon: Smartphone },
  ];

  const steps = [
    { id: 1, title: "Learn with AI", desc: "Adaptive lessons tailored to your pace.", icon: Cpu },
    { id: 2, title: "Build Projects", desc: "Apply skills in real-world scenarios.", icon: Code },
    { id: 3, title: "Monetize Skills", desc: "Get matched with paid opportunities.", icon: Award },
  ];

  const featuredCourses = [
    {
      id: 1, title: "Advanced React Patterns", category: "Development",
      rating: 4.9, students: "12k", image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2, title: "UI/UX Design Masterclass", category: "Design",
      rating: 4.8, students: "8.5k", image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3, title: "Full Stack Python API", category: "Backend",
      rating: 4.9, students: "15k", image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const pricing = [
    { title: "Starter", price: "$0", features: ["2 Free Courses", "Community Access", "Basic Profile"] },
    { title: "Pro", price: "$29", popular: true, features: ["Unlimited Access", "AI Mentor", "Certificate", "Project Review"] },
    { title: "Team", price: "$99", features: ["5 Team Members", "Admin Dashboard", "Custom Paths", "Priority Support"] },
  ];

  return (
    <div ref={containerRef} className="bg-slate-950 text-white overflow-hidden relative selection:bg-cyan-500 selection:text-white">

      {/* Scroll Progress */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 origin-left z-[100]" style={{ scaleX }} />

      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-slate-950 pointer-events-none -z-20" />
        <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] floating-blob mix-blend-screen" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[100px] floating-blob mix-blend-screen animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] floating-blob animation-delay-4000" />
        </motion.div>

        <div className="container mx-auto px-4 text-center z-10">
          <div className="mb-6 overflow-hidden">
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[1.1] mb-6">
              {"LEARN SMARTER.".split("").map((char, i) => (
                <span key={i} className="hero-char inline-block">{char === " " ? "\u00A0" : char}</span>
              ))}
              <br className="hidden md:block" />
              <span className="text-white bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                {"BUILD FASTER.".split("").map((char, i) => (
                  <span key={i + 100} className="hero-char inline-block">{char === " " ? "\u00A0" : char}</span>
                ))}
              </span>
              <br className="hidden md:block" />
              {"EARN SOONER.".split("").map((char, i) => (
                <span key={i + 200} className="hero-char inline-block">{char === " " ? "\u00A0" : char}</span>
              ))}
            </h1>
          </div>

          <p className="hero-sub text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-10 font-light">
            Don't just watch tutorials. Experience the future of adaptive learning powered by AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hero-btn px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transition-shadow"
              >
                Start Learning
              </motion.button>
            </Link>
            <Link to="/courses">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hero-btn px-8 py-4 bg-white/10 text-white border border-white/20 rounded-full font-bold text-lg backdrop-blur-md hover:bg-white/20 transition-colors flex items-center gap-3"
              >
                Explore Courses <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent" />
        </motion.div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-20 border-y border-white/5 bg-slate-900/30 backdrop-blur-sm relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="text-center group cursor-default">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors group-hover:scale-110 duration-300">
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className="text-slate-400 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED COURSES */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <span className="text-cyan-400 font-bold tracking-wider uppercase text-sm mb-2 block">Top Rated</span>
                <h2 className="text-4xl md:text-6xl font-bold">Trending Courses</h2>
              </div>
              <Link to="/courses" className="group flex items-center gap-2 text-white font-bold hover:text-cyan-400 transition-colors">
                View All Courses <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.map((course, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.2}>
                <div className="group rounded-3xl overflow-hidden bg-slate-900 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 cursor-pointer relative">
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60" />
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-white">
                        {course.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 relative z-20 -mt-10">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                        <Star size={16} fill="currentColor" /> {course.rating}
                      </div>
                      <div className="text-slate-400 text-sm flex items-center gap-1">
                        <Users size={14} /> {course.students}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-cyan-400 transition-colors">
                      {course.title}
                    </h3>
                    <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center">
                      <span className="text-white font-bold text-lg">$49.00</span>
                      <Link to={`/enroll/${course.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 rounded-lg bg-white text-black font-bold text-sm hover:bg-cyan-400 transition-colors"
                        >
                          Enroll
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-32 bg-slate-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal>
            <h2 className="text-center text-4xl md:text-5xl font-bold mb-20">How It Works</h2>
          </ScrollReveal>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent border-t border-dashed border-white/20" />

            {steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.2}>
                <div className="text-center relative">
                  <div className="w-24 h-24 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center mx-auto mb-8 shadow-xl relative z-10 group hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 bg-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <step.icon size={40} className="text-white group-hover:text-cyan-400 transition-colors" />
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center border-4 border-slate-900">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 max-w-xs mx-auto">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY WE ARE DIFFERENT (Features) */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why FutureEd?</h2>
              <p className="text-xl text-slate-400">Traditional education ends at the certificate. We stay with you until the paycheck.</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 group">
                  <feat.icon size={40} className="text-cyan-500 mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE DEMO PREVIEW */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/10 to-transparent -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Your Personal <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Growth Engine.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-8">
                Track more than just video views. Our AI analyzes your code quality, project complexity, and collaboration skills to build a real-time mastery profile.
              </p>
              <ul className="space-y-4 mb-10">
                {["Code Quality Analysis", "Soft Skill Tracking", "Market Value Estimation"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg text-white">
                    <CheckCircle className="text-cyan-500" size={20} /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/vision" className="text-cyan-400 font-bold hover:text-cyan-300 inline-flex items-center gap-2">
                See How It Works <ArrowRight size={20} />
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 blur-3xl opacity-20 transform rotate-12" />
                <div className="relative bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 backdrop-blur-xl">
                  {/* Mock Dashboard */}
                  <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500" />
                      <div>
                        <h4 className="font-bold text-white">Alex Morgan</h4>
                        <div className="text-xs text-slate-400">Full Stack Developer Track</div>
                      </div>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">Top 5%</div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-400">React Mastery</span>
                        <span className="text-white font-bold">88%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "88%" }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-cyan-500"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-400">System Design</span>
                        <span className="text-white font-bold">72%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "72%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                          className="h-full bg-purple-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-2xl font-bold text-white mb-1">12</div>
                        <div className="text-xs text-slate-500">Projects Shipped</div>
                      </div>
                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-2xl font-bold text-white mb-1">45h</div>
                        <div className="text-xs text-slate-500">Coding Time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7. PRICING PREVIEW */}
      <section className="py-32 bg-slate-900/30 border-y border-white/5">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Simple Pricing</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((plan, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className={`
                        relative p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2
                        ${plan.popular
                    ? 'bg-slate-800/80 border-cyan-500/50 shadow-2xl shadow-cyan-500/10 z-10 scale-105'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                  }
                     `}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                  <div className="text-4xl font-black text-white mb-6">
                    {plan.price}<span className="text-base font-normal text-slate-400">/mo</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                        <CheckCircle size={16} className={plan.popular ? "text-cyan-400" : "text-slate-500"} />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <button className={`
                           w-full py-4 rounded-xl font-bold transition-all
                           ${plan.popular
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg hover:shadow-cyan-500/25'
                      : 'bg-white/10 text-white hover:bg-white/20'
                    }
                        `}>
                    Choose Plan
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-indigo-950/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" />

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <ScrollReveal>
            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              THE FUTURE OF EDUCATION <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                STARTS TODAY.
              </span>
            </h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Join a community of 50,000+ builders, creators, and innovators.
            </p>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-6 bg-white text-slate-900 text-xl font-bold rounded-full shadow-[0_0_50px_rgba(255,255,255,0.4)] hover:shadow-[0_0_80px_rgba(255,255,255,0.6)] transition-shadow"
              >
                Join The Revolution
              </motion.button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

// Helper Component for Scroll Reveals
const ScrollReveal = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default Home;
