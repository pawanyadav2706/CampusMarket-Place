import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, ShieldCheck, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8faff] overflow-hidden">
      
      {/* --- STICKY BACK BUTTON & NAVIGATION --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center cursor-pointer  gap-2 text-gray-600 hover:text-blue-600 font-bold transition-all"
          >
            <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </div>
            Back
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-xl text-gray-900 italic">CampusCart</span>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-32 px-6 overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[10%] left-[-5%] w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-50" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-sm">
              Our Journey 🚀
            </span>
            <h1 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 leading-tight">
              By the Students, <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                For the Students.
              </span>
            </h1>
            <p className="mt-6 text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Campus Marketplace is more than just a site; it's a movement to make student life affordable, sustainable, and connected.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- BENTO BOX STATS & CONTENT --- */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Story Card */}
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            className="lg:col-span-7 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl shadow-blue-100/50 border border-gray-50 flex flex-col justify-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <ShoppingBag className="text-blue-600" /> Why we started?
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                As students, we saw the struggle—expensive textbooks gathering dust, furniture being tossed after graduation, and the risk of meeting strangers on random classified sites.
              </p>
              <p className="font-medium text-blue-600">
                We wanted a safe "Digital Adda" where you only trade with your own campus mates.
              </p>
            </div>
            <button 
              onClick={() => navigate('/all-products')}
              className="mt-8 flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
            >
              Explore Products <ArrowRight size={20}/>
            </button>
          </motion.div>

          {/* Stats Bento Card */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6">
            <motion.div 
               whileInView={{ opacity: 1, scale: 1 }}
               initial={{ opacity: 0, scale: 0.9 }}
               className="bg-[#1D63FF] p-8 rounded-[2.5rem] text-white flex flex-col justify-center items-center text-center shadow-lg shadow-blue-300"
            >
              <h3 className="text-6xl font-black mb-2">10K+</h3>
              <p className="text-blue-100 font-medium text-lg uppercase tracking-widest">Active Peers</p>
            </motion.div>
            
            <motion.div 
               whileInView={{ opacity: 1, scale: 1 }}
               initial={{ opacity: 0, scale: 0.9 }}
               transition={{ delay: 0.1 }}
               className="bg-indigo-600 p-8 rounded-[2.5rem] text-white flex flex-col justify-center items-center text-center shadow-lg shadow-indigo-300"
            >
              <h3 className="text-6xl font-black mb-2">50+</h3>
              <p className="text-indigo-100 font-medium text-lg uppercase tracking-widest">Campuses</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CORE VALUES GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-20 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900">What we stand for</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Eco Friendly", desc: "Reuse, Resell, Recycle. Save the planet one book at a time.", icon: <Eye />, bg: "bg-green-50", color: "text-green-600" },
            { title: "Student Only", desc: "Strict verification ensures you only deal with real students.", icon: <ShieldCheck />, bg: "bg-orange-50", color: "text-orange-600" },
            { title: "Save Money", desc: "Get essentials at a fraction of the cost from your seniors.", icon: <Target />, bg: "bg-blue-50", color: "text-blue-600" },
            { title: "Unity", desc: "Helping each other grow as a strong campus community.", icon: <Users />, bg: "bg-purple-50", color: "text-purple-600" },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ delay: idx * 0.1 }}
              className="group p-8 bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 hover:border-blue-200 transition-all"
            >
              <div className={`${item.bg} ${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutUs;