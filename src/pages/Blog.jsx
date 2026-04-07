import React, { useState } from 'react';
import { Search, Grid, List } from 'lucide-react';
import { motion } from 'framer-motion';

const Blog = () => {
  const [view, setView] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const posts = [
    { title: 'The Future of EdTech', category: 'Trends', date: 'Oct 15, 2023', excerpt: 'How AI and VR are transforming the way we learn.', color: 'from-blue-500 to-indigo-500' },
    { title: 'Mastering React in 2024', category: 'Development', date: 'Sep 28, 2023', excerpt: 'Essential patterns and libraries for modern React development.', color: 'from-green-500 to-teal-500' },
    { title: 'Design for Developers', category: 'Design', date: 'Sep 10, 2023', excerpt: 'Key principles every developer should know about UI/UX design.', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Latest Insights</h1>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search articles..."
            className="hidden md:block py-2 px-4 rounded-full bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-primary w-64 md:w-80"
          />
          <button onClick={() => setView('grid')} className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}>
            <Grid size={20} />
          </button>
          <button onClick={() => setView('list')} className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}>
            <List size={20} />
          </button>
        </div>
      </div>

      <div className={`grid ${view === 'grid' ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1'} gap-8`}>
        {posts.map((post, i) => (
          <motion.article
            key={i}
            className={`group rounded-2xl overflow-hidden bg-slate-900 shadow-lg border border-slate-800 hover:border-primary/50 transition-all duration-300 ${view === 'list' ? 'md:flex' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className={`aspect-video w-full relative overflow-hidden bg-gradient-to-br ${post.color} ${view === 'list' ? 'md:w-1/3' : ''}`}>
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-2 block">{post.category}</span>
                <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500 mt-auto">
                <span>{post.date}</span>
                <span className="font-medium text-white group-hover:translate-x-1 transition-transform cursor-pointer">Read More →</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
