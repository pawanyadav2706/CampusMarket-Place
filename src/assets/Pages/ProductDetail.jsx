import React, { useState } from 'react';
import { 
  ShoppingBag, Search, Bell, Heart, 
  ChevronRight, Verified, Star, MessageCircle, 
  MapPin, ShieldCheck, ArrowRight, Send 
} from 'lucide-react';

const ProductDetail = () => {
  const [activeImg, setActiveImg] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400", // Placeholder Book
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f8] font-sans text-[#111318]">
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <div className="flex items-center gap-2 text-blue-600">
            <ShoppingBag className="w-8 h-8 font-bold" />
            <h2 className="text-xl font-bold tracking-tight text-gray-900">Campus Marketplace</h2>
          </div>
          
          <div className="flex-1 max-w-md hidden lg:block relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              className="w-full bg-[#f0f1f5] border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" 
              placeholder="Search textbooks, electronics..." 
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=Pawan+Yadav" alt="user" />
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <span>Home</span> <ChevronRight className="w-4 h-4" />
          <span>Textbooks</span> <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Organic Chemistry - 12th Ed</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Images */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 group relative">
              <img src={images[activeImg]} className="w-full h-full object-cover" alt="Main" />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                {activeImg + 1} / {images.length} Photos
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${activeImg === idx ? 'border-blue-600 shadow-md' : 'border-transparent opacity-70'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="thumb" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between mb-2">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-md">Science & Math</span>
                <span className="text-xs text-gray-400">Posted 2h ago</span>
              </div>
              <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Organic Chemistry Textbook - 12th Ed</h1>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-black text-emerald-600">₹45.00</span>
                <span className="text-sm text-gray-400 line-through">₹120.00 New</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <InfoCard icon={<ShieldCheck className="text-blue-600" />} label="Condition" value="Excellent" />
                <InfoCard icon={<MapPin className="text-blue-600" />} label="Pickup" value="Main Quad" />
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 transition-all active:scale-95">
                  <MessageCircle className="w-5 h-5" /> Chat with Seller
                </button>
                <button className="p-4 bg-gray-100 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all">
                  <Heart className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Seller Card */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Meet the Seller</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-blue-50 border-2 border-blue-100 flex items-center justify-center overflow-hidden">
                   <img src="https://ui-avatars.com/api/?name=Alex+Rivera&background=0D8ABC&color=fff" alt="seller" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-bold text-gray-900">Alex Rivera</h4>
                    <Verified className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-xs text-gray-500">B.S. Molecular Biology • Senior</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs font-bold">4.8</span>
                    <span className="text-[10px] text-gray-400 font-medium">(32 deals)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Small Sub-component for Details
const InfoCard = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
    {icon}
    <div>
      <p className="text-[9px] uppercase font-bold text-gray-400">{label}</p>
      <p className="text-sm font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export default ProductDetail;