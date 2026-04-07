import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import gsap from 'gsap';

const WatchlistContext = createContext();

export const useWatchlist = () => useContext(WatchlistContext);

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [toast, setToast] = useState(null); // { message, type: 'success' | 'error' | 'info' }
  const [flyingImage, setFlyingImage] = useState(null); // { src, startRect }
  const navbarIconRef = useRef(null); // Ref to the navbar heart icon

  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToWatchlist = (course, imageRef) => {
    if (watchlist.some(item => item.id === course.id)) {
      showToast("Already in watchlist", "info");
      return;
    }

    // Trigger Flying Animation logic if imageRef is provided
    if (imageRef && imageRef.current && navbarIconRef.current) {
      const startRect = imageRef.current.getBoundingClientRect();
      setFlyingImage({
        src: course.image,
        startRect
      });
    }

    setWatchlist(prev => [...prev, course]);
    setTimeout(() => {
      showToast("Course added to Watchlist", "success");
    }, 800); // Delay toast slightly to match animation
  };

  const removeFromWatchlist = (courseId) => {
    setWatchlist(prev => prev.filter(item => item.id !== courseId));
    showToast("Removed from Watchlist", "info");
  };

  const isInWatchlist = (courseId) => {
    return watchlist.some(item => item.id === courseId);
  };

  return (
    <WatchlistContext.Provider value={{
      watchlist,
      addToWatchlist,
      removeFromWatchlist,
      isInWatchlist,
      navbarIconRef
    }}>
      {children}

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -20, x: 20 }}
            className="fixed top-24 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-2xl"
          >
            {toast.type === 'success' && <CheckCircle className="text-green-400" size={20} />}
            {toast.type === 'info' && <AlertCircle className="text-blue-400" size={20} />}
            <span className="text-white font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flying Image Animation Container */}
      {flyingImage && (
        <FlyingAnimation
          data={flyingImage}
          targetRef={navbarIconRef}
          onComplete={() => setFlyingImage(null)}
        />
      )}
    </WatchlistContext.Provider>
  );
};

// Helper Component for the Flying Animation
const FlyingAnimation = ({ data, targetRef, onComplete }) => {
  const elRef = useRef(null);

  useEffect(() => {
    if (!targetRef.current || !elRef.current) return;

    const targetRect = targetRef.current.getBoundingClientRect();
    const startRect = data.startRect;

    // Initial position
    gsap.set(elRef.current, {
      position: 'fixed',
      left: startRect.left,
      top: startRect.top,
      width: startRect.width,
      height: startRect.height,
      zIndex: 9999,
      borderRadius: '1rem',
      opacity: 1
    });

    // Animate
    const tl = gsap.timeline({ onComplete });

    tl.to(elRef.current, {
      left: targetRect.left + (targetRect.width / 2) - 10, // Center on icon
      top: targetRect.top + (targetRect.height / 2) - 10,
      width: 20,
      height: 20,
      borderRadius: '50%',
      opacity: 0.5,
      duration: 0.8,
      ease: "power3.inOut"
    }).to(elRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.2
    });

    // Tiny bounce effect on target icon at impact
    gsap.to(targetRef.current, {
      scale: 1.4,
      duration: 0.1,
      delay: 0.7,
      yoyo: true,
      repeat: 1
    });

  }, []);

  return (
    <img
      ref={elRef}
      src={data.src}
      className="fixed object-cover pointer-events-none shadow-xl border-2 border-cyan-500"
      alt=""
    />
  );
};
