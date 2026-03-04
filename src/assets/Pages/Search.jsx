import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, MapPin, Heart, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  
  const allProducts = [
    { id: 1, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=500", title: "Calculus 101 Textbook - 12th Ed", price: "3,500", location: "North Campus", user: "Alex J." },
    { id: 2, image: "/pexels-sound-on-3394650.jpg", title: "Sony Wireless Headphones", price: "8,500", location: "Student Union", user: "Sarah M." },
    { id: 3, image: "/pexels-craigmdennis-205421.jpg", title: "MacBook Pro 2020 13 inch", price: "52,000", location: "East Dorms", user: "David K." },
    { id: 4, image: "/pexels-cottonbro-7439757.jpg", title: "Adjustable LED Desk Lamp", price: "1,200", location: "Graduate Housing", user: "Emma L." },
    { id: 5, image: "/pexels-luftschnitzel-100582.jpg", title: "Mountain Bike - 21 Speed", price: "7,000", location: "Sports Complex", user: "Ryan P." },
    { id: 6, image: "/pexels-doouglasma-14691508.jpg", title: "Apple Watch Series 6", price: "15,500", location: "West Wing", user: "Priya S." },
    { id: 7, image: "/pexels-karola-g2-5775.jpg", title: "Casio Scientific Calculator", price: "900", location: "Library Plaza", user: "Ishaan R." },
    { id: 8, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=500", title: "Ergonomic Study Chair", price: "4,500", location: "Main Hostel", user: "Karan W." },
    { id: 9, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=500", title: "North Face Laptop Backpack", price: "2,800", location: "Admin Block", user: "Sneha T." },
    { id: 10, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500", title: "Canon EOS 1500D DSLR", price: "22,000", location: "Fine Arts Dept", user: "Rahul G." },
    { id: 11, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=500", title: "iPad Air 4 + Apple Pencil", price: "38,000", location: "Architecture Studio", user: "Megha V." },
    { id: 12, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=500", title: "Acoustic Guitar - Yamaha", price: "5,500", location: "Music Club", user: "Chris L." },
    { id: 13, image: "https://images.unsplash.com/photo-1531565637446-32307b194362?auto=format&fit=crop&q=80&w=500", title: "Tennis Racket Set", price: "1,800", location: "Tennis Courts", user: "Simran B." },
    { id: 14, image: "/pexels-leeloothefirst-5447100.jpg", title: "Electric Kettle 1.5L", price: "650", location: "D Block Hostel", user: "Arjun M." },
    { id: 15, image: "/pexels-karola-g2-6184.jpg", title: "Mechanical Gaming Keyboard", price: "2,200", location: "CS Lab", user: "Vikram D." },
    { id: 16, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500", title: "Nike Air Max - Size 9", price: "4,200", location: "Sports Complex", user: "Zaid K." },
    { id: 17, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500", title: "24-inch Dell HD Monitor", price: "5,800", location: "IT Block", user: "Rohit A." },
    { id: 18, image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=500", title: "White Lab Coat & Dissection Kit", price: "750", location: "Medical College", user: "Anjali P." },
    { id: 19, image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&q=80&w=500", title: "PS4 Slim with 2 Controllers", price: "14,000", location: "Hostel C", user: "Sahil J." },
    { id: 20, image: "/pexels-siedlisko-dzika-kaczka-839757067-19453753.jpg", title: "Portable Room Heater", price: "1,100", location: "South Campus", user: "Deepak S." },
    { id: 21, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=500", title: "Fujifilm Instax Mini 11", price: "3,200", location: "Girls Hostel", user: "Sanya M." },
    { id: 22, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=500", title: "Foldable Laptop Table", price: "450", location: "Dorm Room 402", user: "Amit B." },
    { id: 23, image: "/pexels-anete-lusina-4790268.jpg", title: "Amazon Echo Dot (4th Gen)", price: "2,500", location: "Student Union", user: "Harsh L." },
    { id: 24, image: "/pexels-vlada-karpovich-6755626.jpg", title: "Prestige Induction Cooktop", price: "1,800", location: "PG Sector 15", user: "Ritu G." },
    { id: 25, image: "/pexels-gabriel-peter-219375-1188649.jpg", title: "Milton Insulated Flask 1L", price: "500", location: "Library", user: "Yash W." },
    { id: 26, image: "/pexels-amar-30070239.jpg", title: "1TB Seagate External HDD", price: "3,000", location: "Engineering Block", user: "Tanmay R." },
    { id: 27, image: "/pexels-katerina-holmes-5905445.jpg", title: "Whiteboard with Markers", price: "600", location: "Study Hall", user: "Nikhil V." },
    { id: 28, image: "/pexels-karola-g2-6464.jpg", title: "Boat Rockerz Headphones", price: "1,200", location: "Main Canteen", user: "Aryan T." },
    { id: 29, image: "/pexels-dom-j-7304-45056.jpg", title: "Exercise Rope", price: "2,400", location: "East Gate", user: "Leo J." },
    { id: 30, image: "/pexels-readymade-3921704.jpg", title: "Mi 20000mAh Power Bank", price: "1,500", location: "Auditorium", user: "Fatima Z." },
    { id: 31, image: "/pexels-karola-g-5202797.jpg", title: "Philips Dry Iron", price: "800", location: "Dorm A", user: "Vivek K." },
    { id: 32, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500", title: "Adjustable Dumbbells (5kg x2)", price: "1,300", location: "Gymkhana", user: "Manoj U." },
    { id: 33, image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&q=80&w=500", title: "Compound Microscope", price: "12,500", location: "Biology Dept", user: "Dr. Verma" },
    { id: 34, image: "/pexels-xexusdesigner-777001.jpg", title: "Dorm Setup: RGB + Bean Bag", price: "2,100", location: "Hostel Block B", user: "Suresh K." }
  ];

  // --- UPGRADED FUZZY SEARCH LOGIC ---
  const filteredProducts = useMemo(() => {
    if (!searchQuery) return [];
    const lowerQuery = searchQuery.toLowerCase();
    return allProducts.filter(product => {
      const titleWords = product.title.toLowerCase();
      // Yahan hum "includes" use kar rahe hain taaki agar beech ke letters bhi match ho to result aaye
      return titleWords.includes(lowerQuery);
    });
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Search Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50 px-4 py-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          {/* Back to Home with Cursor Pointer */}
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2 p-2 hover:bg-blue-50 rounded-xl transition-all cursor-pointer group border border-transparent hover:border-blue-200"
            title="Back to Home"
          >
            <ArrowLeft className="w-6 h-6 text-slate-600 group-hover:text-blue-600" />
            <span className="hidden md:block text-sm font-bold text-slate-600 group-hover:text-blue-600">Home</span>
          </button>
          
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              autoFocus
              placeholder="Search by letters (e.g. 'top' for Laptop, 'cal' for Calculator)" 
              className="w-full bg-slate-100 border-2 border-transparent focus:border-blue-500 rounded-2xl py-3.5 pl-12 pr-12 outline-none text-lg transition-all shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-slate-200 rounded-full cursor-pointer transition-colors"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8">
        {!searchQuery ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl mb-8 border border-slate-100">
              <SearchIcon className="w-20 h-20 text-blue-500/20" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 mb-3">What are you looking for?</h2>
            <p className="text-slate-500 text-lg mb-10">Type any part of the name to find your product.</p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {['Book', 'Phone', 'Watch', 'Cycle'].map((tag) => (
                <button 
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-6 py-3 bg-white border-2 border-slate-100 rounded-2xl text-base font-bold text-slate-600 cursor-pointer hover:border-blue-500 hover:text-blue-600 hover:shadow-lg transition-all active:scale-95"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-700">
                Matches for <span className="text-blue-600 underline decoration-2 underline-offset-4">"{searchQuery}"</span>
              </h2>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                {filteredProducts.length} results
              </span>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer flex flex-col"
                  >
                    <div className="h-52 overflow-hidden relative">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-blue-600 text-sm font-black px-4 py-2 rounded-2xl shadow-lg">
                        ₹{item.price}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-bold text-slate-800 text-md leading-snug mb-4 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h3>
                      <div className="mt-auto">
                        <div className="flex items-center gap-2 text-slate-400 text-xs mb-4 font-semibold uppercase tracking-widest">
                          <MapPin className="w-4 h-4 text-blue-400" /> {item.location}
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                          <span className="text-xs font-bold text-slate-600 flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                            👤 {item.user}
                          </span>
                          <button className="p-2 hover:bg-red-50 rounded-full transition-colors cursor-pointer group/heart">
                            <Heart className="w-5 h-5 text-slate-300 group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-[3rem] shadow-inner border border-dashed border-slate-200">
                <div className="text-7xl mb-6">🏜️</div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">Nothing found!</h3>
                <p className="text-slate-400 mb-8">No product matches those letters. Try something else?</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all cursor-pointer shadow-lg shadow-blue-200"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;