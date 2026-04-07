import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useWatchlist } from '../../context/WatchlistContext';

export const WatchlistButton = ({ course, imageRef }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    setIsAdded(isInWatchlist(course.id));
  }, [isInWatchlist, course.id]);

  const handleClick = (e) => {
    e.preventDefault();
    if (isAdded) {
      removeFromWatchlist(course.id);
      setIsAdded(false);

      // Remove animation
      gsap.to(iconRef.current, {
        scale: 1,
        color: '#64748b', // slate-500
        duration: 0.3
      });
    } else {
      addToWatchlist(course, imageRef || buttonRef.current);
      setIsAdded(true);

      // Add animation timeline
      const tl = gsap.timeline();

      // Pop scale
      tl.to(iconRef.current, {
        scale: 1.5,
        duration: 0.2,
        ease: "back.out(1.7)"
      })
        .to(iconRef.current, {
          scale: 1,
          color: '#ec4899', // pink-500
          duration: 0.3,
          ease: "elastic.out(1, 0.3)"
        });

      // Glow pulse
      gsap.fromTo(buttonRef.current,
        { boxShadow: "0 0 0 0 rgba(236, 72, 153, 0.7)" },
        {
          boxShadow: "0 0 20px 0 rgba(236, 72, 153, 0)",
          duration: 0.8,
          ease: "power2.out"
        }
      );
    }
  };

  return (
    <div className="relative group/watchlist">
      {/* Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 bg-slate-900 border border-white/10 rounded-lg text-xs font-bold text-white whitespace-nowrap shadow-xl z-50 pointer-events-none backdrop-blur-md"
          >
            {isAdded ? "Remove from Watchlist" : "Add to Watchlist"}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 rotate-45 border-r border-b border-white/10" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={buttonRef}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileTap={{ scale: 0.9 }}
        className={`relative z-20 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 backdrop-blur-sm
          ${isAdded
            ? 'bg-pink-500/10 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.3)]'
            : 'bg-slate-900/50 border-white/20 hover:border-white/50 hover:bg-white/10'
          }
        `}
      >
        <span ref={iconRef}>
          <Heart
            size={18}
            className={`transition-colors duration-300 ${isAdded ? 'fill-pink-500 text-pink-500' : 'text-slate-400 group-hover:text-white'}`}
          />
        </span>

        {/* Floating "+ Added" text */}
        <AnimatePresence>
          {isAdded && (
            <motion.div
              initial={{ opacity: 0, y: 0, scale: 0.5 }}
              animate={{ opacity: 1, y: -30, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 text-pink-400 text-[10px] font-bold pointer-events-none whitespace-nowrap"
            >
              + Added
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
};

export default WatchlistButton;
