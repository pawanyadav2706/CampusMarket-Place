import React from 'react';
import { ArrowLeft, MapPin, Lamp, Search, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Gear = () => {
  const navigate = useNavigate();

  // Image load na hone par ye aesthetic placeholder aayega
  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=500";
  };

  // --- NEW AESTHETIC GEAR DATA ---
  const items = [
    { id: 1, title: "Modern LED Desk Lamp", price: "1,200", location: "Graduate Housing", user: "Emma L.", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=500" },
    { id: 2, title: "Mountain Bike - 21 Speed", price: "7,000", location: "Sports Complex", user: "Ryan P.", img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=500" },
    { id: 3, title: "Ergonomic Mesh Chair", price: "4,500", location: "Main Hostel", user: "Karan W.", img: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=500" },
    { id: 4, title: "Full Size Yoga Mat", price: "800", location: "Gymkhana", user: "Sneha T.", img: "https://images.unsplash.com/photo-1592432676556-26d54d00f70b?auto=format&fit=crop&q=80&w=500" },
    { id: 5, title: "Electric Kettle 1.5L", price: "650", location: "D Block Hostel", user: "Arjun M.", img: "https://images.unsplash.com/photo-1522543558187-768b6df7c25c?auto=format&fit=crop&q=80&w=500" },
    { id: 6, title: "Comfortable Bean Bag", price: "1,500", location: "South Campus", user: "Deepak S.", img: "https://images.unsplash.com/photo-1595111101533-31518f978051?auto=format&fit=crop&q=80&w=500" },
    { id: 7, title: "Aesthetic Wall Poster Set", price: "400", location: "West Wing", user: "Sanya M.", img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=500" },
    { id: 8, title: "Portable Bluetooth Speaker", price: "2,200", location: "Hostel A", user: "Kabir R.", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=500" },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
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
                placeholder="Search dorm gear..." 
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
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Lamp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Campus Gear & Decor</h1>
          </div>
          <p className="text-slate-500 font-medium">Equip your dorm with the best pre-loved gear from fellow students.</p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={item.title} 
                  onError={handleImageError}
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg border border-white/20">
                  <span className="text-blue-600 font-black text-sm">₹{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                  {item.title}
                </h3>
                
                <div className="space-y-4 mt-auto">
                  <p className="text-slate-400 text-[11px] font-bold flex items-center gap-1.5 uppercase tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" /> {item.location}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center text-[12px] border border-blue-200 shadow-sm">
                        👤
                      </div>
                      <span className="text-xs font-bold text-slate-700">{item.user}</span>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 bg-slate-50 rounded-lg hover:bg-red-50 transition-colors group/heart">
                            <Heart className="w-4 h-4 text-slate-300 group-hover:text-red-500 transition-all" />
                        </button>
                        <button className="bg-blue-600 text-white text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl font-black opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                        Details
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

export default Gear;