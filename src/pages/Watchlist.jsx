import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWatchlist } from '../context/WatchlistContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import WatchlistButton from '../components/common/WatchlistButton';

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-950 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-full h-[600px] bg-gradient-to-b from-purple-900/10 via-slate-950 to-slate-950 -z-10" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">My Watchlist</h1>
          <p className="text-slate-400 text-lg">
            {watchlist.length > 0
              ? `You have ${watchlist.length} course${watchlist.length > 1 ? 's' : ''} saved for later.`
              : "Your learning journey is waiting."
            }
          </p>
        </div>

        {watchlist.length === 0 ? (
          // Empty State
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-32 h-32 bg-slate-900 rounded-full flex items-center justify-center mb-8 border border-white/10 shadow-2xl relative">
              <ShoppingBag size={48} className="text-slate-600" />
              <div className="absolute top-0 right-0 w-8 h-8 bg-pink-500/20 rounded-full animate-ping" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Your watchlist is empty</h2>
            <p className="text-slate-400 mb-8 max-w-sm">
              Explore our catalog of premium courses and save the ones you want to master.
            </p>
            <Link to="/courses">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-full shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all flex items-center gap-2"
              >
                Explore Courses <ArrowRight size={20} />
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          // Grid Layout
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {watchlist.map((course, idx) => (
                <CourseCard key={course.id} course={course} idx={idx} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper Card Component
const CourseCard = ({ course, idx }) => {
  const { removeFromWatchlist } = useWatchlist();
  const imageRef = useRef(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
      transition={{ delay: idx * 0.1 }}
      layout
      className="group relative bg-slate-900 border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/10"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60" />
        <img
          ref={imageRef}
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 z-30">
          <button
            onClick={() => removeFromWatchlist(course.id)}
            className="w-8 h-8 rounded-full bg-slate-900/50 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all text-slate-400"
            title="Remove"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="text-xs font-bold text-cyan-400 mb-2 uppercase tracking-wider">{course.category}</div>
        <h3 className="font-bold text-white mb-2 line-clamp-2 min-h-[3rem] group-hover:text-pink-400 transition-colors">
          {course.title}
        </h3>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
          <span className="font-bold text-white">${course.price || '49.99'}</span>
          <Link to={`/course/${course.id}`}>
            <button className="text-sm font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors">
              View Course
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default Watchlist;
