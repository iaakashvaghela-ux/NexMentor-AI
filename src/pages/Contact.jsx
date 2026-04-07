import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-8">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Get in Touch</h1>
        <p className="text-slate-400">Have a question or just want to say hi? We'd love to hear from you.</p>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-slate-300">
            <Mail size={20} className="text-primary" /> <span>hello@futureed.com</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <Phone size={20} className="text-primary" /> <span>+1 (555) 000-0000</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <MapPin size={20} className="text-primary" /> <span>123 Future St, Tech City</span>
          </div>
        </div>
      </div>
      <form className="space-y-6 glass-card p-8 rounded-2xl">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Name</label>
          <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Email</label>
          <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Message</label>
          <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors"></textarea>
        </div>
        <button className="w-full py-3 bg-primary hover:bg-primary/90 rounded-lg font-bold text-white transition-all shadow-lg shadow-primary/25">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
