import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, MapPin, Banknote, AlertTriangle, 
  PhoneCall, ArrowLeft, ShieldCheck, Zap, Clock, Users 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SafetyGuidelines = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] pb-20 overflow-hidden font-sans">
      
      {/* --- STICKY NAVIGATION WITH BACK BUTTON --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center cursor-pointer gap-2 text-gray-600 hover:text-blue-600 font-bold transition-all"
          >
            <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </div>
            Back to Marketplace
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <ShieldCheck size={18} className="text-white" />
            </div>
            <span className="font-black text-xl text-gray-900 italic tracking-tight">CampusSafety</span>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mt-32 mb-20 px-6">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block p-4 bg-red-50 text-red-600 rounded-3xl mb-6 shadow-inner"
        >
          <ShieldAlert size={48} />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight"
        >
          Your Safety, <span className="text-blue-600">Our Priority.</span>
        </motion.h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          While we verify every student on our platform, following these safety protocols ensures your transactions remain 100% secure.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* --- Section 1: Meeting Protocols --- */}
          <motion.div variants={itemVariants} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/40">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <MapPin className="text-blue-600" size={28} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Meeting Guidelines</h2>
            <ul className="space-y-6">
              {[
                { label: "Daylight Hours", text: "Always schedule your meetings between 10 AM and 5 PM for better visibility.", icon: <Clock /> },
                { label: "Public Campus Spots", text: "The University cafeteria, Library entrance, or Main Gate are the safest locations.", icon: <Users /> },
                { label: "The Buddy System", text: "Avoid going alone; always bring a friend along when finalizing a deal.", icon: <ShieldCheck /> }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="h-2 w-2 bg-blue-600 rounded-full mt-2.5 shrink-0" />
                  <p className="text-gray-600 leading-snug">
                    <span className="font-bold text-gray-900 block mb-1 text-lg">{item.label}</span>
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* --- Section 2: Payment Safety --- */}
          <motion.div variants={itemVariants} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/40">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
              <Banknote className="text-green-600" size={28} />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Payment Rules</h2>
            <ul className="space-y-6">
              {[
                { label: "No Advance Payments", text: "Never send money or 'token amounts' before physically inspecting the item.", icon: <Zap /> },
                { label: "Inspect Before Pay", text: "Check electronics and books thoroughly. Pay only when you are satisfied.", icon: <Zap /> },
                { label: "Beware of QR Scams", text: "Remember: You never need to scan a QR code to 'receive' money.", icon: <Zap /> }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="h-2 w-2 bg-green-600 rounded-full mt-2.5 shrink-0" />
                  <p className="text-gray-600 leading-snug">
                    <span className="font-bold text-gray-900 block mb-1 text-lg">{item.label}</span>
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* --- Section 3: Warning Signs --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-12 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 p-10 rounded-[3rem]"
        >
          <div className="flex items-center gap-3 mb-8 text-orange-800 font-black text-2xl tracking-tight">
            <AlertTriangle size={32} /> RED FLAGS TO WATCH FOR
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/50">
              <p className="text-orange-900 font-black mb-2 text-lg uppercase">Suspicious Pricing</p>
              <p className="text-sm text-orange-800 font-medium leading-relaxed">If a high-end gadget is listed at an impossibly low price, it’s likely a scam.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/50">
              <p className="text-orange-900 font-black mb-2 text-lg uppercase">Extreme Urgency</p>
              <p className="text-sm text-orange-800 font-medium leading-relaxed">Be wary of sellers who pressure you to pay 'right now' to avoid losing the deal.</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/50">
              <p className="text-orange-900 font-black mb-2 text-lg uppercase">Off-Platform Chat</p>
              <p className="text-sm text-orange-800 font-medium leading-relaxed">Stay safe by keeping all your conversations within our official chat system.</p>
            </div>
          </div>
        </motion.div>

        {/* Help Banner */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="mt-16 text-center bg-blue-600 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full" />
          <h3 className="text-3xl font-black mb-4 relative z-10">Facing an issue with a listing?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto relative z-10">Our support team is available to investigate and block fraudulent accounts instantly.</p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-black flex items-center gap-3 mx-auto hover:bg-gray-100 transition-all duration-300 relative z-10 shadow-xl group-hover:scale-105">
            <PhoneCall size={22} /> Report Incident Now
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default SafetyGuidelines;