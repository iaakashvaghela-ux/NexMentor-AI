import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, Star, LayoutGrid, List } from 'lucide-react';
import { Link } from 'react-router-dom';
import WatchlistButton from '../components/common/WatchlistButton';

const Courses = () => {
  const [view, setView] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Business', 'Marketing'];

  const courses = [
    { id: 1, title: 'Advanced React Patterns', category: 'Web Development', rating: 4.8, students: 2300, price: 49.99, level: 'Advanced', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    { id: 2, title: 'UI/UX Design Masterclass', category: 'Design', rating: 4.9, students: 5100, price: 59.99, level: 'Beginner', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    { id: 3, title: 'Python for Data Science', category: 'Data Science', rating: 4.7, students: 1800, price: 39.99, level: 'Intermediate', image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    { id: 4, title: 'Digital Marketing 101', category: 'Marketing', rating: 4.5, students: 1200, price: 29.99, level: 'Beginner', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    { id: 5, title: 'Full Stack Web Development', category: 'Web Development', rating: 4.9, students: 8500, price: 89.99, level: 'Beginner', image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
    { id: 6, title: 'Agile Project Management', category: 'Business', rating: 4.6, students: 950, price: 34.99, level: 'Intermediate', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' },
  ];

  const filteredCourses = activeCategory === 'All' ? courses : courses.filter(c => c.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Explore Courses</h1>
          <p className="text-slate-400">Discover the best courses to grow your skills.</p>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              className="pl-12 pr-4 py-3 bg-slate-800 border border-white/10 rounded-full text-white focus:outline-none focus:border-cyan-400 w-full md:w-64 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 bg-slate-800 p-1 rounded-lg border border-white/10">
            <button onClick={() => setView('grid')} className={`p-2 rounded-md transition-colors ${view === 'grid' ? 'bg-cyan-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
              <LayoutGrid size={20} />
            </button>
            <button onClick={() => setView('list')} className={`p-2 rounded-md transition-colors ${view === 'list' ? 'bg-cyan-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2"><Filter size={18} /> Filters</h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${activeCategory === cat ? 'border-cyan-400 bg-cyan-400' : 'border-slate-600 group-hover:border-slate-400'}`}>
                        {activeCategory === cat && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <input
                        type="radio"
                        name="category"
                        className="hidden"
                        checked={activeCategory === cat}
                        onChange={() => setActiveCategory(cat)}
                      />
                      <span className={`text-sm transition-colors ${activeCategory === cat ? 'text-white font-medium' : 'text-slate-400 group-hover:text-slate-200'}`}>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Level</h4>
                <div className="space-y-2">
                  {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded bg-slate-800 border-slate-600 text-cyan-400 focus:ring-cyan-400/50" />
                      <span className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Price Range</h4>
                <input type="range" className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400" />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>$0</span>
                  <span>$200+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className={`grid ${view === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
            <AnimatePresence>
              {filteredCourses.map((course, idx) => (
                <CourseCard key={course.id} course={course} view={view} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Course Card Component to handle individual refs
const CourseCard = ({ course, view }) => {
  const imageRef = useRef(null);
  const { title, category, rating, students, price, level, image, id } = course;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className={`group bg-slate-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 ${view === 'list' ? 'flex flex-row' : 'flex-col'}`}
    >
      {/* Card Image */}
      <div className={`relative overflow-hidden ${view === 'list' ? 'w-48 h-full' : 'h-48 w-full'}`}>
        <div className="absolute top-3 left-3 z-30 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md text-xs font-bold text-white border border-white/10 uppercase tracking-wider">
          {level}
        </div>

        {/* Watchlist Button */}
        <div className="absolute top-3 right-3 z-30">
          <WatchlistButton course={course} imageRef={imageRef} />
        </div>

        <img
          ref={imageRef}
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-1 relative z-20">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{category}</span>
          <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
            <Star size={12} fill="currentColor" />
            <span>{rating}</span>
          </div>
        </div>
        <h3 className="font-bold text-white text-lg mb-2 leading-tight group-hover:text-cyan-400 transition-colors cursor-pointer">
          <Link to={`/course/${id}`}>{title}</Link>
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
          <div className="text-slate-400 text-sm">{students.toLocaleString()} students</div>
          <div className="text-white font-bold text-lg">${price}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default Courses;
