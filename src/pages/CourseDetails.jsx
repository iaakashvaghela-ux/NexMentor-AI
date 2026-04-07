import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Check, ChevronDown, Award, Clock, BarChart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWatchlist } from '../context/WatchlistContext';

const CourseDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [activeAccordion, setActiveAccordion] = useState(0);

  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const imageRef = useRef(null);

  // Mock Data (Ideally fetched by ID)
  const course = {
    id: parseInt(id) || 1,
    title: 'Advanced React Patterns & Performance Optimization',
    category: 'Development',
    price: 49.99,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
  };

  const sections = [
    { title: 'Introduction', items: ['Course Overview (2m)', 'Setting Up Environment (10m)'] },
    { title: 'React Basics', items: ['JSX Deep Dive (15m)', 'Props vs State (12m)', 'Component Lifecycle (8m)'] },
    { title: 'Advanced Hooks', items: ['useCallback & useMemo (18m)', 'Custom Hooks (22m)'] },
    { title: 'Performance', items: ['React.memo (5m)', 'Code Splitting (12m)'] }
  ];

  const handleWatchlistClick = () => {
    if (isInWatchlist(course.id)) {
      removeFromWatchlist(course.id);
    } else {
      addToWatchlist(course, imageRef);
    }
  };

  const isAdded = isInWatchlist(course.id);

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Thumbnail / Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative aspect-video rounded-3xl overflow-hidden bg-slate-800 shadow-2xl shadow-primary/10 group cursor-pointer"
          >
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center pl-1 group-hover:scale-110 transition-transform duration-300">
                <Play size={32} fill="white" className="text-white" />
              </div>
            </div>
            <img
              ref={imageRef}
              src={course.image}
              alt="Course Thumbnail"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* ... Title & Metadata ... */}
          <div className="flex flex-col gap-4">
            <span className="text-primary font-bold tracking-wider text-sm uppercase">{course.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">{course.title}</h1>
            <p className="text-xl text-slate-300 leading-relaxed">Master the art of building scalable, high-performance React applications using advanced patterns and modern best practices.</p>

            <div className="flex items-center gap-6 text-sm text-slate-400 py-4 border-y border-white/10">
              <div className="flex items-center gap-2"><Clock size={16} /> <span>12h 30m</span></div>
              <div className="flex items-center gap-2"><BarChart size={16} /> <span>Advanced</span></div>
              <div className="flex items-center gap-2 text-yellow-500 font-bold"><Award size={16} /> <span>4.9 (2.1k ratings)</span></div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-4">
            <div className="flex border-b border-white/10 mb-6">
              {['curriculum', 'instructor', 'reviews'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-medium transition-colors relative capitalize ${activeTab === tab ? 'text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {tab}
                  {activeTab === tab && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'curriculum' && (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-4">
                  {sections.map((section, idx) => (
                    <div key={idx} className="border border-white/10 rounded-xl overflow-hidden bg-slate-800/20">
                      <button
                        onClick={() => setActiveAccordion(activeAccordion === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
                      >
                        <span className="font-bold text-white">{section.title}</span>
                        <ChevronDown size={20} className={`text-slate-400 transition-transform ${activeAccordion === idx ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {activeAccordion === idx && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                            <ul className="bg-slate-900/50 p-6 pt-0 space-y-3">
                              {section.items.map((item, idxx) => (
                                <li key={idxx} className="flex items-center gap-3 text-slate-300 text-sm">
                                  <div className="w-6 h-6 rounded-full border border-slate-600 flex items-center justify-center flex-shrink-0">
                                    <Play size={10} fill="currentColor" />
                                  </div>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-3xl font-bold text-white mb-2">${course.price} <span className="text-lg text-slate-500 line-through font-normal ml-2">$199.99</span></div>
            <div className="text-emerald-400 text-sm font-bold mb-6">75% OFF for limited time!</div>

            <Link to={`/enroll/${course.id}`} className="block w-full mb-4">
              <button className="w-full py-4 bg-primary hover:bg-primary/90 rounded-xl font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all transform active:scale-95">Enroll Now</button>
            </Link>

            <button
              onClick={handleWatchlistClick}
              className={`w-full py-4 border rounded-xl font-bold text-white transition-all mb-8 
                    ${isAdded
                  ? 'bg-pink-500/10 border-pink-500 text-pink-500 hover:bg-pink-500/20'
                  : 'bg-white/5 hover:bg-white/10 border-white/10'
                }`}
            >
              {isAdded ? "Remove from Watchlist" : "Add to Watchlist"}
            </button>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <h4 className="font-bold text-white mb-2">This course includes:</h4>
              {['24 hours on-demand video', '15 downloadable resources', 'Full lifetime access', 'Access on mobile and TV', 'Certificate of completion'].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <Check size={16} className="text-green-500 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
