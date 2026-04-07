import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, MessageCircle } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';

const BlogDetails = () => {
  const { id } = useParams();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 max-w-4xl relative">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50" style={{ scaleX }} />
      <div className="mb-8">
        <Link to="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Blog
        </Link>
        <span className="text-primary font-semibold text-sm uppercase tracking-wider block mb-2">Technology</span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">The Future of AI in Education: Personalized Learning for Everyone</h1>
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" />
            <span className="text-white font-medium">Dr. Emily Chen</span>
          </div>
          <span>•</span>
          <span>Oct 24, 2023</span>
          <span>•</span>
          <span>5 min read</span>
          <div className="ml-auto flex gap-4">
            <button className="text-slate-400 hover:text-white transition-colors"><Share2 size={18} /></button>
            <button className="text-slate-400 hover:text-white transition-colors"><MessageCircle size={18} /></button>
          </div>
        </div>
      </div>

      <article className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-slate-300 prose-a:text-primary prose-img:rounded-xl prose-img:shadow-2xl mb-24">
        <p className="lead text-xl text-slate-200 font-light leading-relaxed mb-6">Artificial Intelligence is not just a buzzword; it's a transformative force that is reshaping how we teach and learn. Imagine a classroom where every student receives a curriculum tailored specifically to their strengths, weaknesses, and learning pace.</p>
        <div className="bg-slate-800/50 p-6 border-l-4 border-primary rounded-r-xl my-8 italic text-slate-200">
          "The goal of education is not to fill a bucket but to light a fire." - W.B. Yeats
        </div>
        <p>This is the promise of AI-driven personalized learning. By analyzing vast amounts of data, AI algorithms can identify patterns in student performance that human teachers might miss.</p>
        <h2>Why It Matters</h2>
        <p>Traditional education often follows a "one size fits all" approach. However, students have diverse needs. Some grasp mathematical concepts quickly but struggle with languages, while others excel in creative arts but find logic challenging.</p>
        <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" alt="AI Education" className="w-full h-auto object-cover rounded-2xl my-8 shadow-2xl shadow-blue-500/10" />
        <p>With AI, we can create dynamic learning paths that adapt in real-time. If a student struggles with a concept, the system can offer alternative explanations, visual aids, or practice problems until mastery is achieved.</p>
      </article>

      <div className="border-t border-white/10 pt-12 pb-24">
        <h3 className="text-2xl font-bold text-white mb-6">Related Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2].map(i => (
            <div key={i} className="flex gap-4 items-start group cursor-pointer hover:bg-white/5 p-4 rounded-xl transition-colors">
              <div className="w-24 h-24 bg-slate-800 rounded-lg flex-shrink-0" />
              <div>
                <h4 className="font-bold text-white mb-1 group-hover:text-primary transition-colors">Machine Learning Basics</h4>
                <p className="text-xs text-slate-500">Sep 12, 2023 • 10 min read</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
