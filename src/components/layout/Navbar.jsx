import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, ChevronRight, Sun, Moon, Heart } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useWatchlist } from '../../context/WatchlistContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { watchlist, navbarIconRef } = useWatchlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'About', path: '/about' },
    { name: 'Vision', path: '/vision' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <div className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
        isScrolled
          ? 'glass bg-slate-900/80 backdrop-blur-md py-3 border-white/10'
          : 'bg-transparent py-5'
      )}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
              NM
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              NexMentor AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-cyan-400 relative group',
                  location.pathname === link.path ? 'text-cyan-400' : 'text-slate-300'
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.span layoutId="underline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400" />
                )}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">

            {/* Watchlist Icon */}
            <Link to="/watchlist" className="relative group">
              <div ref={navbarIconRef} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                <Heart
                  size={22}
                  className={cn(
                    "transition-colors duration-300",
                    watchlist.length > 0 ? "text-pink-500 fill-pink-500" : "text-slate-300 group-hover:text-pink-400"
                  )}
                />
                <AnimatePresence>
                  {watchlist.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0 right-0 w-4 h-4 rounded-full bg-pink-500 text-[10px] font-bold text-white flex items-center justify-center border border-slate-900"
                    >
                      {watchlist.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Link>

            <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors text-sm">
              Log in
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              <span>Get Started</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/watchlist" className="relative p-2">
              <Heart size={20} className={watchlist.length > 0 ? "text-pink-500 fill-pink-500" : "text-white"} />
              {watchlist.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-pink-500 border border-slate-900" />
              )}
            </Link>
            <button
              className="text-white p-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-slate-900 border-l border-white/10 md:hidden"
          >
            <div className="p-5 flex justify-between items-center border-b border-white/10">
              <span className="text-xl font-bold text-white">Menu</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-slate-400 hover:text-white bg-white/5 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-2 h-full overflow-y-auto pb-20">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium p-3 rounded-lg flex items-center justify-between transition-colors",
                    location.pathname === link.path ? "bg-cyan-500/10 text-cyan-400" : "text-slate-300 hover:bg-white/5"
                  )}
                >
                  {link.name}
                  <ChevronRight size={16} className="text-slate-600" />
                </Link>
              ))}

              <div className="my-4 border-t border-white/10" />

              <Link
                to="/watchlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium p-3 rounded-lg flex items-center gap-3 text-slate-300 hover:bg-pink-500/10 hover:text-pink-400 transition-colors"
              >
                <Heart size={20} /> My Watchlist
                <span className="ml-auto bg-pink-500/20 text-pink-400 text-xs px-2 py-0.5 rounded-full">{watchlist.length}</span>
              </Link>

              <div className="mt-auto flex flex-col gap-4">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl border border-white/10 text-center text-white font-medium hover:bg-white/5 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-center text-white font-medium shadow-lg hover:brightness-110 transition-all"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
