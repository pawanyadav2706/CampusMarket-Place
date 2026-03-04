import React, { useState } from 'react';
import { Search, ShieldCheck, Heart, PlusCircle, Twitter, Instagram, Facebook, Mail, MapPin, Phone, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // --- Filter Logic
  const [filter, setFilter] = useState('all');

  const handleAuthRedirect = (tab) => {
    navigate('/login', { state: { activeTab: tab } });
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('/')}>
          <img 
            src="Gemini_Generated_Image_jwh6zujwh6zujwh6.png" 
            alt="Campus Marketplace Logo" 
            className="h-10 w-10 object-contain rounded-lg shadow-sm" 
            onError={(e) => { e.target.src = "https://via.placeholder.com/40?text=CM"; }} 
          />
          <span className="font-bold text-black-600 text-xl tracking-tight">Campus Marketplace</span>
        </div>
        
        <div className="flex-1 max-w-2xl mx-12">
          <div className="relative cursor-text" onClick={() => navigate('/search')}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              readOnly 
              placeholder="Search products, textbooks, electronics..." 
              className="w-full bg-slate-100 border-none rounded-lg py-2.5 pl-10 pr-4 cursor-text outline-none text-sm transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <button 
            onClick={() => handleAuthRedirect('login')} 
            className="hover:text-blue-600 font-semibold cursor-pointer transition-colors"
          >
            Login
          </button>
          <button 
            onClick={() => handleAuthRedirect('signup')} 
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition shadow-md cursor-pointer active:scale-95"
          >
            Create Account
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4 bg-blue-50 w-fit px-3 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4" /> Verified Campus Listings
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Your Campus, <br />
            <span className="text-blue-600">Your Marketplace</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-md mb-8 leading-relaxed">
            The safest way to buy and sell textbooks, tech, and dorm essentials with fellow students. Join thousands of students today.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => handleAuthRedirect('login')}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
            >
              Start Shopping <span>→</span>
            </button>
            <button 
              onClick={() => handleNavigate('/how-it-works')}
              className="border border-slate-200 bg-white px-8 py-4 rounded-xl font-bold hover:bg-slate-50 cursor-pointer transition-all active:scale-95"
            >
              How it works
            </button>
          </div>
        </div>
        <div className="flex-1 w-full">
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 aspect-video md:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
              alt="Students collaborating on campus" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold">Browse by Category</h2>
            <p className="text-slate-500 mt-1">Find exactly what you need for the semester</p>
          </div>
          <button className="text-blue-600 text-sm font-semibold hover:underline cursor-pointer flex items-center gap-1" onClick={() => handleNavigate('/all-products')}>
            View all ↗
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CategoryCard icon="📚" title="Books" subtitle="Textbooks, Fiction, Notes, & More" onClick={() => handleNavigate('/category/books')} />
          <CategoryCard icon="💻" title="Electronics" subtitle="Laptops, Phones, & Accessories" onClick={() => handleNavigate('/category/electronics')} />
          <CategoryCard icon="🎒" title="Gear" subtitle="Dorm Decor, Bikes, & Sports" onClick={() => handleNavigate('/category/gear')} />
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="max-w-7xl mx-auto px-8 py-12 mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">Featured Near You</h2>
            <p className="text-slate-400 text-sm mt-1">Recently listed items from your university area</p>
          </div>
          <div className="flex bg-slate-100 p-1.5 rounded-xl text-sm font-medium">
            <button 
                onClick={() => setFilter('all')} 
                className={`${filter === 'all' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'} px-4 py-2 rounded-lg cursor-pointer transition-all`}
            >
                All Items
            </button>
            <button 
                onClick={() => setFilter('recent')} 
                className={`${filter === 'recent' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'} px-4 py-2 rounded-lg cursor-pointer transition-all`}
            >
                Recent
            </button>
            <button 
                onClick={() => setFilter('lowhigh')} 
                className={`${filter === 'lowhigh' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'} px-4 py-2 rounded-lg cursor-pointer transition-all`}
            >
                Price: Low-High
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=500" title="Calculus 101 Textbook - 12th Ed" price="3,500" location="North Campus" user="Alex J." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-sound-on-3394650.jpg" title="Sony Wireless Headphones" price="8,500" location="Student Union" user="Sarah M." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-craigmdennis-205421.jpg" title="MacBook Pro 2020 13 inch" price="52,000" location="East Dorms" user="David K." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-cottonbro-7439757.jpg" title="Adjustable LED Desk Lamp" price="1,200" location="Graduate Housing" user="Emma L." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-luftschnitzel-100582.jpg" title="Mountain Bike - 21 Speed" price="7,000" location="Sports Complex" user="Ryan P." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-doouglasma-14691508.jpg" title="Apple Watch Series 6" price="15,500" location="West Wing" user="Priya S." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-karola-g2-5775.jpg" title="Casio Scientific Calculator" price="900" location="Library Plaza" user="Ishaan R." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=500" title="Ergonomic Study Chair" price="4,500" location="Main Hostel" user="Karan W." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=500" title="North Face Laptop Backpack" price="2,800" location="Admin Block" user="Sneha T." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500" title="Canon EOS 1500D DSLR" price="22,000" location="Fine Arts Dept" user="Rahul G." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=500" title="iPad Air 4 + Apple Pencil" price="38,000" location="Architecture Studio" user="Megha V." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=500" title="Acoustic Guitar - Yamaha" price="5,500" location="Music Club" user="Chris L." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1531565637446-32307b194362?auto=format&fit=crop&q=80&w=500" title="Tennis Racket Set" price="1,800" location="Tennis Courts" user="Simran B." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-leeloothefirst-5447100.jpg" title="Electric Kettle 1.5L" price="650" location="D Block Hostel" user="Arjun M." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-karola-g2-6184.jpg" title="Mechanical Gaming Keyboard" price="2,200" location="CS Lab" user="Vikram D." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500" title="Nike Air Max - Size 9" price="4,200" location="Sports Complex" user="Zaid K." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500" title="24-inch Dell HD Monitor" price="5,800" location="IT Block" user="Rohit A." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=500" title="White Lab Coat & Dissection Kit" price="750" location="Medical College" user="Anjali P." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&q=80&w=500" title="PS4 Slim with 2 Controllers" price="14,000" location="Hostel C" user="Sahil J." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-siedlisko-dzika-kaczka-839757067-19453753.jpg" title="Portable Room Heater (Winter)" price="1,100" location="South Campus" user="Deepak S." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=500" title="Fujifilm Instax Mini 11" price="3,200" location="Girls Hostel" user="Sanya M." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=500" title="Foldable Laptop Table" price="450" location="Dorm Room 402" user="Amit B." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-anete-lusina-4790268.jpg" title="Amazon Echo Dot (4th Gen)" price="2,500" location="Student Union" user="Harsh L." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-vlada-karpovich-6755626.jpg" title="Prestige Induction Cooktop" price="1,800" location="PG Sector 15" user="Ritu G." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-gabriel-peter-219375-1188649.jpg" title="Milton Insulated Flask 1L" price="500" location="Library" user="Yash W." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-amar-30070239.jpg" title="1TB Seagate External HDD" price="3,000" location="Engineering Block" user="Tanmay R." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-katerina-holmes-5905445.jpg" title="Whiteboard (2x3 ft) with Markers" price="600" location="Study Hall" user="Nikhil V." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-karola-g2-6464.jpg" title="Boat Rockerz Headphones" price="1,200" location="Main Canteen" user="Aryan T." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-dom-j-7304-45056.jpg" title="Exercise Rope" price="2,400" location="East Gate" user="Leo J." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-readymade-3921704.jpg" title="Mi 20000mAh Power Bank" price="1,500" location="Auditorium" user="Fatima Z." />
          )}

          {(filter === 'all' || filter === 'lowhigh') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-karola-g-5202797.jpg" title="Philips Dry Iron" price="800" location="Dorm A" user="Vivek K." />
          )}

          {(filter === 'all') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500" title="Adjustable Dumbbells (5kg x2)" price="1,300" location="Gymkhana" user="Manoj U." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=500" title="Fairy Lights & Photo Clips" price="300" location="Common Room" user="faisal D." />
          )}

          {(filter === 'all' || filter === 'recent') && (
            <ProductCard onNavigate={() => handleNavigate('/product-detail')} image="/pexels-xexusdesigner-777001.jpg" title="Dorm Setup: RGB Strips + Bean Bag" price="2,100" location="Hostel Block B" user="Suresh K." />
          )}

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white pt-16 pb-8 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <div className="bg-white p-1.5 rounded-lg shadow-md">
                 <img src="Gemini_Generated_Image_jwh6zujwh6zujwh6.png" alt="Logo" className="h-8 w-8 object-contain" />
               </div>
               <span className="font-bold text-xl text-black">Campus Marketplace</span>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              The ultimate destination for students to trade, sell, and buy campus essentials safely. Built by students, for students.
            </p>
            <div className="flex gap-5">
              <Twitter className="w-5 h-5 text-white hover:text-blue-300 cursor-pointer transition-all" />
              <Instagram className="w-5 h-5 text-white hover:text-blue-300 cursor-pointer transition-all" />
              <Facebook className="w-5 h-5 text-white hover:text-blue-300 cursor-pointer transition-all" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('/about')}>About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('/safety')}>Safety Guidelines</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('/ambassadors')}>Campus Ambassadors</li>
              <li className="hover:text-white cursor-pointer transition-colors" onClick={() => handleNavigate('/stories')}>Success Stories</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-white mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li className="hover:text-white cursor-pointer transition-colors">Help Center</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Report a Scam</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-lg"><Mail className="w-4 h-4" /></div> 
                e.g.name@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-lg"><MapPin className="w-4 h-4" /></div> 
                Student Center, Hostel
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-blue-500 p-2 rounded-lg"><Phone className="w-4 h-4" /></div> 
                +1 123423542364
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto border-t border-blue-500/50 pt-8 text-center text-blue-100/80">
          <p className="text-xs uppercase tracking-widest font-medium">© 2026 Campus Marketplace. Built with ❤️ for students.</p>
        </div>
      </footer>

      {/* Sell Floating Button */}
      <button 
        onClick={() => handleAuthRedirect('signup')}
        className="fixed bottom-8 right-8 bg-emerald-500 text-white px-7 py-4 rounded-full font-bold shadow-2xl flex items-center gap-2 hover:bg-emerald-600 hover:scale-105 transition-all z-50 cursor-pointer active:scale-95 group"
      >
        <PlusCircle className="w-6 h-6 group-hover:rotate-90 transition-transform" /> 
        <span className="text-lg">Sell Item</span>
      </button>
    </div>
  );
};

// Helper Components
const CategoryCard = ({ icon, title, subtitle, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
  >
    <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h3 className="font-bold text-xl mb-2 text-slate-800">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{subtitle}</p>
  </div>
);

const ProductCard = ({ image, title, price, location, user, onNavigate }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 group flex flex-col h-full">
    <div className="h-56 overflow-hidden relative">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-blue-600 text-sm font-bold px-3 py-1.5 rounded-lg shadow-sm">
        ₹{price}
      </div>
    </div>
    <div className="p-5 flex flex-col flex-1">
      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className="font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">{title}</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4 flex items-center gap-1">
        <MapPin className="w-3 h-3" /> {location}
      </p>

      {/* --- NEW VIEW BUTTON --- */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // Card click se bachane ke liye
          onNavigate();
        }}
        className="w-full cursor-pointer mb-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all active:scale-95 border border-blue-100 shadow-sm"
      >
        <Eye className="w-4 h-4 " /> View Item
      </button>

      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-50">
        <span className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-[10px]">👤</div>
          {user}
        </span>
        <button className="p-2 hover:bg-red-50 rounded-full transition-colors group/heart">
          <Heart className="w-4 h-4 text-slate-300 group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all" />
        </button>
      </div>
    </div>
  </div>
);

export default Home;