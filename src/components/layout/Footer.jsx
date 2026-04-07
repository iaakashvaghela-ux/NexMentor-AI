import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-gradient bg-slate-900 border-t border-white/10 mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 text-slate-400">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              FutureEd
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Empowering the next generation of learners with cutting-edge technology and immersive experiences.
            </p>
            <div className="flex gap-4 mt-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-all text-slate-400">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold transform-uppercase text-sm tracking-wider">PLATFORM</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {['Home', 'Courses', 'Pricing', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase()}`} className="hover:text-primary transition-colors hover:pl-2 relative duration-300">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold transform-uppercase text-sm tracking-wider">RESOURCES</h4>
            <ul className="flex flex-col gap-2 text-sm">
              {['Documentation', 'Community', 'Help Center', 'Terms of Service', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <Link to="#" className="hover:text-primary transition-colors hover:pl-2 relative duration-300">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold transform-uppercase text-sm tracking-wider">STAY UPDATED</h4>
            <p className="text-sm">Get the latest updates and resources directly to your inbox.</p>
            <form className="flex w-full relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-4 pr-12 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 text-white placeholder:text-slate-500 transition-all font-light"
              />
              <button className="absolute right-1 top-1 bottom-1 p-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-md transition-all flex items-center justify-center">
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light">
          <p>© {new Date().getFullYear()} FutureEd Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
