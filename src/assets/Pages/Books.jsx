import React from 'react';
import { ArrowLeft, MapPin, BookOpen, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Books = () => {
  const navigate = useNavigate();
  
  // --- ONLY BOOKS DATA ---
  const books = [
    { id: 1, title: "Calculus 101 - 12th Ed", price: "3,500", location: "North Campus", user: "Alex J.", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=500" },
    { id: 2, title: "Organic Chemistry: Structure and Function", price: "2,200", location: "Library Block", user: "Priya S.", img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=500" },
    { id: 3, title: "Introduction to Algorithms (CLRS)", price: "4,000", location: "CS Dept", user: "Rahul K.", img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=500" },
    { id: 4, title: "Modern Physics for Scientists", price: "1,800", location: "Science Lab", user: "Amit R.", img: "https://images.unsplash.com/photo-1628870970113-790176378877?auto=format&fit=crop&q=80&w=500" },
    { id: 5, title: "Data Structures using C++", price: "1,500", location: "Hostel Block A", user: "Suresh M.", img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=500" },
    { id: 6, title: "Economics: Principles & Policy", price: "950", location: "Arts Faculty", user: "Neha T.", img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=500" },
    { id: 7, title: "Business Communication Essentials", price: "1,200", location: "Management Wing", user: "Vikram D.", img: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=500" },
    { id: 8, title: "Art of Public Speaking", price: "600", location: "Main Library", user: "Ishaan R.", img: "https://images.unsplash.com/photo-1476081718509-b5d0b615a113?auto=format&fit=crop&q=80&w=500" },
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
                placeholder="Search in books..." 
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
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Academic Books</h1>
          </div>
          <p className="text-slate-500 font-medium">Browse through our collection of verified textbooks and study materials.</p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={item.title} 
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg border border-white/20">
                  <span className="text-blue-600 font-black text-sm">₹{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                
                <div className="space-y-3 mt-auto">
                  <p className="text-slate-400 text-xs font-semibold flex items-center gap-1.5 uppercase tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" /> {item.location}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center text-[12px] border border-blue-200 shadow-sm">
                        👤
                      </div>
                      <span className="text-xs font-bold text-slate-700">{item.user}</span>
                    </div>
                    <button className="bg-blue-600 text-white text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl font-black opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-700 shadow-md">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State / More Coming Soon */}
        <div className="mt-16 text-center py-12 border-2 border-dashed border-slate-200 rounded-[2rem]">
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">More Books are being added daily</p>
        </div>
      </main>
    </div>
  );
};

export default Books;