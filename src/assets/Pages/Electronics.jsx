import React from 'react';
import { ArrowLeft, MapPin, Cpu, Search, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Electronics = () => {
  const navigate = useNavigate();

  // Image load na hone par ye backup image dikhayega
  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=500";
  };

  // --- PREMIUM ELECTRONICS DATA ---
  const items = [
    { id: 1, title: "Sony WH-1000XM4 Wireless Headphones", price: "18,500", location: "Student Union", user: "Sarah M.", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=500" },
    { id: 2, title: "MacBook Pro 2020 - M1 Chip - 8/256GB", price: "52,000", location: "East Dorms", user: "David K.", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=500" },
    { id: 3, title: "Apple Watch Series 6 (Space Grey)", price: "15,500", location: "West Wing", user: "Priya S.", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=500" },
    { id: 4, title: "Mechanical Gaming Keyboard - RGB", price: "2,200", location: "CS Lab", user: "Vikram D.", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=500" },
    { id: 5, title: "Dell 24-inch UltraSharp Monitor", price: "8,800", location: "IT Block", user: "Rohit A.", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500" },
    { id: 6, title: "Logitech MX Master 3 Mouse", price: "4,500", location: "Library", user: "Yash W.", img: "https://images.unsplash.com/photo-1527860299272-af3eb00b8ee6?auto=format&fit=crop&q=80&w=500" },
    { id: 7, title: "Amazon Echo Dot (4th Gen)", price: "2,500", location: "Student Union", user: "Harsh L.", img: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&q=80&w=500" },
    { id: 8, title: "GoPro Hero 9 Black", price: "19,000", location: "Sports Complex", user: "Zaid K.", img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&q=80&w=500" },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-all cursor-pointer group font-bold"
          >
            <div className="p-2 rounded-full group-hover:bg-blue-50 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </div>
            Back to Home
          </button>
          
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
            <div className="relative w-full cursor-text" onClick={() => navigate('/search')}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input 
                type="text" 
                readOnly
                placeholder="Search gadgets..." 
                className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 outline-none text-sm cursor-text hover:bg-slate-200 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Page Title */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-slate-900 p-2 rounded-xl shadow-lg shadow-slate-200">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Electronics & Gadgets</h1>
          </div>
          <p className="text-slate-500 font-medium">Find the best deals on pre-owned tech from your college mates.</p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={item.title} 
                  onError={handleImageError}
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/20">
                  <span className="text-slate-900 font-black text-sm">₹{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                  {item.title}
                </h3>
                
                <div className="space-y-4 mt-auto">
                  <p className="text-slate-400 text-[11px] font-bold flex items-center gap-1.5 uppercase tracking-widest">
                    <MapPin className="w-3.5 h-3.5 text-red-400" /> {item.location}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-[12px] border border-slate-200">
                        👤
                      </div>
                      <span className="text-xs font-bold text-slate-600">{item.user}</span>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 bg-slate-50 rounded-lg hover:bg-red-50 transition-colors group/heart">
                            <Heart className="w-4 h-4 text-slate-300 group-hover/heart:text-red-500 transition-all" />
                        </button>
                        <button className="bg-slate-900 text-white text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl font-black hover:bg-blue-600 transition-all shadow-md">
                        View
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Electronics;