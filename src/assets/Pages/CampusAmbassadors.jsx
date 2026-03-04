import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Users, Zap, Star, Gift, 
  ArrowLeft, GraduationCap, Rocket, CheckCircle2 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CampusAmbassadors = () => {
  const navigate = useNavigate();

  const benefits = [
    {
      title: "Exclusive Rewards",
      desc: "Earn commission on every referral and get premium CampusCart merch.",
      icon: <Gift className="text-pink-500" />,
      bg: "bg-pink-50"
    },
    {
      title: "Leadership Experience",
      desc: "Lead marketing campaigns and build your resume with a real startup experience.",
      icon: <Users className="text-blue-500" />,
      bg: "bg-blue-50"
    },
    {
      title: "Networking",
      desc: "Connect with ambassadors from top universities across the country.",
      icon: <Rocket className="text-purple-500" />,
      bg: "bg-purple-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white pb-20 overflow-hidden font-sans">
      {/* --- STICKY NAV --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center cursor-pointer gap-2 text-slate-600 hover:text-blue-600 font-bold transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <Star size={16} className="text-white fill-current" />
            </div>
            <span className="font-black text-xl text-slate-900 italic tracking-tight">AmbassadorHub</span>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-black mb-8 border border-blue-100"
          >
            <Trophy size={16} /> BECOME A CAMPUS LEADER
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black text-slate-900 leading-none mb-6"
          >
            Represent <span className="text-blue-600">Your Campus.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            Join the elite circle of student leaders who are transforming the way campus 
            marketplaces work. Gain skills, earn rewards, and grow with us.
          </motion.p>
        </div>
      </section>

      {/* --- BENEFITS BENTO GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 rounded-[3rem] bg-slate-50 border border-slate-100 flex flex-col items-center text-center group transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-100"
            >
              <div className={`w-20 h-20 ${item.bg} rounded-[2rem] flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform duration-500`}>
                {React.cloneElement(item.icon, { size: 36 })}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="max-w-5xl mx-auto px-6 mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 blur-[80px] rounded-full" />

          <div className="relative z-10">
            <GraduationCap size={64} className="text-blue-400 mx-auto mb-8" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to lead?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto font-medium">
              Applications for the Fall Semester are now open. Limited spots available per campus.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2 group">
                Apply Now <Zap size={20} className="fill-current group-hover:scale-125 transition-transform" />
              </button>
              <div className="flex items-center gap-2 text-white/60 font-bold">
                <CheckCircle2 size={18} className="text-green-400" /> Free to Join
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default CampusAmbassadors;