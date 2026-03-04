import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ArrowLeft, Heart, MessageCircle, Share2, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SuccessStories = () => {
  const navigate = useNavigate();

  const stories = [
    {
      name: "Rohan Mehta",
      role: "Final Year Student",
      campus: "IIT Delhi",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      story: "I sold all my semester-3 textbooks within 2 hours of listing! The buyer was from the same hostel, so we met at the canteen and the deal was done. Highly recommended!",
      tag: "Fast Selling"
    },
    {
      name: "Ananya Sharma",
      role: "Sophomore",
      campus: "DU South Campus",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      story: "Found a MacBook M1 at a price I couldn't believe. Being a student, budget was tight, but CampusCart made it possible to buy safely from a senior.",
      tag: "Great Deals"
    },
    {
      name: "Aditya Singh",
      role: "Ambassador",
      campus: "LPU",
      image: "https://randomuser.me/api/portraits/men/85.jpg",
      story: "CampusCart isn't just a marketplace; it's a community. I've met so many helpful seniors through this platform while buying lab equipment.",
      tag: "Community"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fcfdff] pb-20 font-sans">
      {/* --- STICKY NAV --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center  cursor-pointer gap-2 text-slate-600 hover:text-blue-600 font-bold transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Heart size={16} className="text-white fill-current" />
            </div>
            <span className="font-black text-xl text-slate-900 tracking-tighter">StudentVoices</span>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-black mb-6 border border-green-100"
          >
            <Star size={14} className="fill-current" /> 1,000+ HAPPY TRADES
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-[1.1]"
          >
            Real Stories from <br />
            <span className="text-blue-600">Your Campus.</span>
          </motion.h1>
          <p className="text-xl text-slate-500 font-medium">
            Discover how students are saving money and building connections.
          </p>
        </div>
      </section>

      {/* --- STORIES GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative flex flex-col h-full"
            >
              <div className="absolute top-8 right-8 text-blue-100">
                <Quote size={40} className="fill-current" />
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-blue-50" />
                <div>
                  <h3 className="font-black text-slate-900 text-lg">{item.name}</h3>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{item.campus}</p>
                </div>
              </div>

              <div className="inline-block px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-xs font-bold mb-4 w-fit">
                #{item.tag}
              </div>

              <p className="text-slate-600 leading-relaxed font-medium mb-8 flex-grow italic">
                "{item.story}"
              </p>

              <div className="pt-6 border-t border-slate-50 flex items-center justify-between text-slate-400">
                <div className="flex items-center gap-4">
                  <Heart size={18} className="hover:text-red-500 cursor-pointer transition-colors" />
                  <MessageCircle size={18} className="hover:text-blue-500 cursor-pointer transition-colors" />
                </div>
                <Share2 size={18} className="hover:text-slate-900 cursor-pointer transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- STATS STRIP --- */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-blue-600 rounded-[3rem] p-10 md:p-16 text-white flex flex-col md:flex-row items-center justify-around gap-12 shadow-2xl shadow-blue-200">
          <div className="text-center">
            <h4 className="text-5xl font-black mb-2">98%</h4>
            <p className="text-blue-100 font-bold uppercase tracking-wider text-sm">Trust Score</p>
          </div>
          <div className="h-12 w-[1px] bg-blue-400 hidden md:block"></div>
          <div className="text-center">
            <h4 className="text-5xl font-black mb-2">₹2L+</h4>
            <p className="text-blue-100 font-bold uppercase tracking-wider text-sm">Student Savings</p>
          </div>
          <div className="h-12 w-[1px] bg-blue-400 hidden md:block"></div>
          <div className="text-center">
            <h4 className="text-5xl font-black mb-2">500+</h4>
            <p className="text-blue-100 font-bold uppercase tracking-wider text-sm">Verified Listings</p>
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="text-center py-20 px-6">
        <h2 className="text-4xl font-black text-slate-900 mb-8">Ready to write your story?</h2>
        <button 
          onClick={() => navigate('/add-product')}
          className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:scale-105 transition-transform flex items-center gap-3 mx-auto shadow-2xl"
        >
          <TrendingUp size={20} /> Start Selling Now
        </button>
      </section>
    </div>
  );
};

export default SuccessStories;