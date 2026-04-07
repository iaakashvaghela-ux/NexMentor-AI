import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    { name: 'Basic', price: 'Free', features: ['Access to 5 courses', 'Community Access', 'Certificate of Completion'] },
    { name: 'Pro', price: '$29/mo', features: ['Unlimited Courses', 'Priority Support', 'Project Feedback', 'Mentorship Sessions'], popular: true },
    { name: 'Enterprise', price: 'Custom', features: ['Dedicated Account Manager', 'Custom Learning Paths', 'API Access', 'SSO Integration'] },
  ];

  return (
    <div className="pt-24 min-h-screen container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
        <p className="text-slate-400">Choose the plan that fits your learning journey.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-primary bg-primary/10 scale-105 shadow-2xl shadow-primary/20' : 'border-white/10 bg-slate-800/50'} backdrop-blur-md`}
          >
            {plan.popular && <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>}
            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
            <div className="text-3xl font-bold text-primary mb-6">{plan.price}</div>
            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-3 text-slate-300 text-sm">
                  <Check size={16} className="text-green-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/25' : 'bg-white/10 text-white hover:bg-white/20'}`}>
              Choose {plan.name}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
