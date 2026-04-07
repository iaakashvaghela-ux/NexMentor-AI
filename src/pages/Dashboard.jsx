import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, GraduationCap, Settings, Bell, Search, Star, Clock, Trophy, CheckCircle, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const sidebarItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'courses', icon: BookOpen, label: 'My Courses' },
    { id: 'achievements', icon: Trophy, label: 'Achievements' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400"><BookOpen size={24} /></div>
                  <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-lg">+12%</span>
                </div>
                <h3 className="text-2xl font-bold text-white">4</h3>
                <p className="text-slate-400 text-sm">Courses in Progress</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400"><GraduationCap size={24} /></div>
                  <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-lg">+2</span>
                </div>
                <h3 className="text-2xl font-bold text-white">12</h3>
                <p className="text-slate-400 text-sm">Completed Courses</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-400"><Clock size={24} /></div>
                  <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-lg">+2.4h</span>
                </div>
                <h3 className="text-2xl font-bold text-white">148h</h3>
                <p className="text-slate-400 text-sm">Hours Spent Learning</p>
              </div>
            </div>

            <h2 className="text-xl font-bold text-white mb-6">Continue Learning</h2>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="bg-slate-800/30 border border-white/5 p-4 rounded-xl flex flex-col md:flex-row gap-4 hover:bg-slate-800/50 transition-colors group cursor-pointer">
                  <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden relative">
                    <img src={`https://images.unsplash.com/photo-${i === 1 ? '1555099962-4199c345e5dd' : '1587620962725-abab7fe55159'}?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} alt="Course" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <div className="w-0 h-0 border-l-[10px] border-l-white border-y-[6px] border-y-transparent ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-white text-lg group-hover:text-primary transition-colors">{i === 1 ? 'Advanced React Patterns' : 'UI Design Fundamentals'}</h3>
                      <span className="text-xs font-bold text-slate-400">{i === 1 ? '4h 12m' : '2h 30m'} left</span>
                    </div>
                    <div className="w-full bg-slate-700 h-2 rounded-full mb-4 overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: i === 1 ? '45%' : '72%' }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-6 h-6 rounded-full" />
                        <span className="text-xs text-slate-400">Sarah Jenkins</span>
                      </div>
                      <Link to="/course/1" className="text-sm font-bold text-white hover:text-primary transition-colors">Resume</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      case 'courses':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">My Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-slate-800/30 border border-white/5 rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
                  <div className="h-40 relative">
                    <img src={`https://images.unsplash.com/photo-${i === 1 ? '1555099962-4199c345e5dd' : i === 2 ? '1587620962725-abab7fe55159' : i === 3 ? '1526379095098-d400fd0bf935' : '1432888498266-38ffec3eaf0a'}?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`} alt="Course" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs text-white font-bold">
                      {i % 2 === 0 ? 'Completed' : 'In Progress'}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">
                      {i === 1 ? 'Advanced React Patterns' : i === 2 ? 'UI/UX Design Masterclass' : i === 3 ? 'Python for Data Science' : 'Digital Marketing 101'}
                    </h3>
                    <div className="w-full bg-slate-700 h-1.5 rounded-full mb-4 overflow-hidden">
                      <div className={`h-full rounded-full ${i % 2 === 0 ? 'bg-green-500 w-full' : 'bg-primary w-2/3'}`} />
                    </div>
                    <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-bold text-white transition-colors">
                      {i % 2 === 0 ? 'Review Course' : 'Continue Learning'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'achievements':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-4">Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Fast Learner', desc: 'Completed 5 courses in a month', icon: Trophy, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
                { title: 'Consistent', desc: '7 day study streak', icon: Clock, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                { title: 'Top Scorer', desc: 'Scored 100% in React Quiz', icon: Star, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                { title: 'Community', desc: 'Helped 50 students', icon: Shield, color: 'text-green-400', bg: 'bg-green-400/10' },
                { title: 'Early Bird', desc: 'Finished a course before deadline', icon: CheckCircle, color: 'text-pink-400', bg: 'bg-pink-400/10' },
              ].map((badge, idx) => (
                <div key={idx} className="bg-slate-800/30 border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-slate-800/50 transition-all">
                  <div className={`w-16 h-16 rounded-full ${badge.bg} flex items-center justify-center mb-4`}>
                    <badge.icon size={32} className={badge.color} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{badge.title}</h3>
                  <p className="text-slate-400 text-sm">{badge.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-2xl font-bold text-white mb-4">Account Settings</h2>

            <div className="space-y-6">
              <div className="bg-slate-800/30 border border-white/5 p-6 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/10 pb-2">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">Full Name</label>
                    <input type="text" defaultValue="Alex Morgan" className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">Email Address</label>
                    <input type="email" defaultValue="alex.morgan@example.com" className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm text-slate-400">Bio</label>
                    <textarea rows="3" defaultValue="Passionate learner and aspiring Full Stack Developer." className="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary" />
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/30 border border-white/5 p-6 rounded-2xl space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/10 pb-2">Notifications</h3>
                <div className="space-y-3">
                  {['Email notifications for new courses', 'Push notifications for messages', 'Weekly progress report'].map((setting, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-slate-900 border-white/20 text-primary focus:ring-primary" />
                      <span className="text-slate-300">{setting}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-xl font-bold text-white transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-20 min-h-screen container mx-auto px-4 pb-12 flex flex-col lg:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0">
        <div className="sticky top-24 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5">
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full rounded-full object-cover border-2 border-slate-900" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Alex Morgan</h3>
              <p className="text-xs text-slate-400">Student</p>
            </div>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="hidden lg:block mt-8 pt-6 border-t border-white/10">
            <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl p-4 border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-white">Daily Goal</span>
                <span className="text-xs text-primary">80%</span>
              </div>
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent w-[80%]" />
              </div>
              <p className="text-xs text-slate-400 mt-2">Keep it up! You're on a streak.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-slate-400">Manage your {activeTab} here.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 bg-slate-800 border border-white/10 rounded-full text-sm text-white focus:outline-none focus:border-primary w-64" />
            </div>
            <button className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-800" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
