import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard, Lock, User, Mail, ShieldCheck,
  ArrowRight, CheckCircle, Star, Calendar
} from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

const Enroll = () => {
  const { id } = useParams();
  const [step, setStep] = useState(1);

  // Mock Course Data (In a real app, fetch based on ID)
  const course = {
    title: "Advanced React Patterns & Performance",
    instructor: "Sarah Jenkins",
    rating: 4.9,
    lessons: 42,
    duration: "12h 30m",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent -z-10" />
      <div className="fixed top-1/2 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* LEFT COLUMN - FORM */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-4xl font-bold mb-2">Secure Enrollment</h1>
              <p className="text-slate-400">Complete your registration to get instant access.</p>
            </motion.div>

            {/* Step 1: Account Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold border border-cyan-500/50">1</div>
                <h2 className="text-xl font-bold">Personal Details</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input type="text" placeholder="John Doe" className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input type="email" placeholder="john@example.com" className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Payment */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold border border-white/10">2</div>
                <h2 className="text-xl font-bold">Payment Method</h2>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 mb-6">
                <button className="flex-1 py-3 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 rounded-xl font-bold flex items-center justify-center gap-2">
                  <CreditCard size={18} /> Card
                </button>
                <button className="flex-1 py-3 bg-slate-800/50 border border-white/10 text-slate-400 rounded-xl font-bold hover:bg-slate-800 transition-colors">
                  PayPal
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-mono" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400 ml-1">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-center" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400 ml-1">CVC</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                      <input type="text" placeholder="123" className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 text-sm text-slate-400 bg-slate-800/30 p-4 rounded-xl">
                <ShieldCheck className="text-green-400" size={20} />
                <span>Your payment is secured with 256-bit SSL encryption.</span>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-bold text-white text-lg shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all flex items-center justify-center gap-2"
            >
              Complete Enrollment <ArrowRight size={20} />
            </motion.button>
          </div>

          {/* RIGHT COLUMN - SUMMARY */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="sticky top-28 space-y-6"
            >
              {/* Course Card */}
              <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                <div className="h-40 bg-slate-800 relative">
                  <img src={course.image} alt="Course" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-bold rounded-full">
                      Bestseller
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{course.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                    <div className="flex items-center text-yellow-400 gap-1">
                      <Star size={14} fill="currentColor" /> {course.rating}
                    </div>
                    <span>•</span>
                    <span>{course.lessons} Lessons</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-slate-300">
                      <span>Original Price</span>
                      <span className="line-through text-slate-500">$99.99</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Discount</span>
                      <span className="text-green-400">-50% OFF</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-xl pt-2">
                      <span>Total</span>
                      <span>${course.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantee */}
              <div className="p-6 rounded-3xl bg-slate-900/50 border border-white/10 text-center">
                <ShieldCheck className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h4 className="font-bold text-white mb-1">30-Day Money-Back Guarantee</h4>
                <p className="text-sm text-slate-400">Not satisfied? Get a full refund, no questions asked.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Enroll;
