import React, { useState } from "react";
import { 
  FiBox, FiDollarSign, FiMessageSquare, FiBell, 
  FiSearch, FiPlus, FiShoppingBag, FiGrid, FiUser, 
  FiLogOut, FiSettings, FiFilter, FiX, FiShoppingCart 
} from "react-icons/fi";

const Dashboard = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Stats Data 
  const stats = [
    { id: 1, title: "Active Ads", value: "12", icon: <FiBox />, color: "text-blue-600", bg: "bg-blue-100" },
    { id: 2, title: "Total Views", value: "1,240", icon: <FiGrid />, color: "text-purple-600", bg: "bg-purple-100" },
    { id: 3, title: "Credits", value: "₦2,500", icon: <FiDollarSign />, color: "text-emerald-600", bg: "bg-emerald-100" },
    { id: 4, title: "Unread", value: "5", icon: <FiMessageSquare />, color: "text-orange-600", bg: "bg-orange-100" },
  ];

  // Product Data (SARA 33 ITEMS JAISA TUNE DIYA THA)
  const products = [
    { id: 1, name: "Calculus 101 Textbook - 12th Ed", price: "3,500", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 2, name: "Sony Wireless Headphones", price: "8,500", img: "/pexels-sound-on-3394650.jpg", status: "In Stock" },
    { id: 3, name: "MacBook Pro 2020 13 inch", price: "52,000", img: "/pexels-craigmdennis-205421.jpg", status: "New" },
    { id: 4, name: "Adjustable LED Desk Lamp", price: "1,200", img: "/pexels-cottonbro-7439757.jpg", status: "In Stock" },
    { id: 5, name: "Mountain Bike - 21 Speed", price: "1,200", img: "/pexels-luftschnitzel-100582.jpg", status: "In Stock" },
    { id: 6, name: "Apple Watch Series 6", price: "1,200", img: "/pexels-doouglasma-14691508.jpg", status: "In Stock" },
    { id: 7, name: "Casio Scientific Calculator", price: "1,200", img: "/pexels-karola-g2-5775.jpg", status: "In Stock" },
    { id: 8, name: "Ergonomic Study ChairNorth Face Laptop Backpack", price: "1,200", img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 9, name: "North Face Laptop Backpack", price: "1,200", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 10, name: "Canon EOS 1500D DSLR", price: "1,200", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 11, name: "iPad Air 4 + Apple Pencil", price: "1,200", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 12, name: "Acoustic Guitar - Yamaha", price: "1,200", img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 13, name: "Tennis Racket Set", price: "1,200", img: "https://images.unsplash.com/photo-1531565637446-32307b194362?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 14, name: "Electric Kettle 1.5L", price: "1,200", img: "/pexels-leeloothefirst-5447100.jpg", status: "In Stock" },
    { id: 15, name: "Mechanical Gaming Keyboard", price: "1,200", img: "/pexels-karola-g2-6184.jpg", status: "In Stock" },
    { id: 16, name: "Nike Air Max - Size 9", price: "1,200", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 17, name: "24-inch Dell HD Monitor", price: "1,200", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 18, name: "White Lab Coat & Dissection Kit", price: "1,200", img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 19, name: "Portable Room Heater (Winter)", price: "1,200", img: "/pexels-siedlisko-dzika-kaczka-839757067-19453753.jpg", status: "In Stock" },
    { id: 20, name: "Fujifilm Instax Mini 11", price: "1,200", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 21, name: "Fujifilm Instax Mini 11", price: "1,200", img: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 22, name: "Foldable Laptop Table", price: "1,200", img: "/pexels-anete-lusina-4790268.jpg", status: "In Stock" },
    { id: 23, name: "Amazon Echo Dot (4th Gen)", price: "1,200", img: "/pexels-vlada-karpovich-6755626.jpg", status: "In Stock" },
    { id: 24, name: "Milton Insulated Flask 1L", price: "1,200", img: "/pexels-gabriel-peter-219375-1188649.jpg", status: "In Stock" },
    { id: 25, name: "1TB Seagate External HDD", price: "1,200", img: "/pexels-amar-30070239.jpg", status: "In Stock" },
    { id: 26, name: "Whiteboard (2x3 ft) with Markers", price: "1,200", img: "/pexels-katerina-holmes-5905445.jpg", status: "In Stock" },
    { id: 27, name: "Boat Rockerz Headphones", price: "1,200", img: "/pexels-karola-g2-6464.jpg", status: "In Stock" },
    { id: 28, name: "Exercise Rope", price: "1,200", img: "/pexels-dom-j-7304-45056.jpg", status: "In Stock" },
    { id: 29, name: "Mi 20000mAh Power Bank", price: "1,200", img: "/pexels-readymade-3921704.jpg", status: "In Stock" },
    { id: 30, name: "Philips Dry Iron", price: "1,200", img: "/pexels-karola-g-5202797.jpg", status: "In Stock" },
    { id: 31, name: "Adjustable Dumbbells (5kg x2)", price: "1,200", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 32, name: "Fairy Lights & Photo Clips", price: "1,200", img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=500", status: "In Stock" },
    { id: 33, name: "Dorm Setup: RGB Strips + Bean Bag", price: "1,200", img: "/pexels-xexusdesigner-777001.jpg", status: "In Stock" },
  ];

  // --- FILTERING LOGIC ---
  const [finalProducts, setFinalProducts] = useState(products);

  const applyFilters = () => {
    let temp = products.filter((item) => {
      const priceNum = parseInt(item.price.replace(/,/g, ""));
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All Categories" || 
        (selectedCategory === "Electronics" && (item.name.toLowerCase().includes("sony") || item.name.toLowerCase().includes("macbook") || item.name.toLowerCase().includes("camera") || item.name.toLowerCase().includes("keyboard"))) ||
        (selectedCategory === "Books" && item.name.toLowerCase().includes("textbook")) ||
        (selectedCategory === "Furniture" && (item.name.toLowerCase().includes("chair") || item.name.toLowerCase().includes("table")));
      
      const matchesMin = minPrice === "" || priceNum >= parseInt(minPrice);
      const matchesMax = maxPrice === "" || priceNum <= parseInt(maxPrice);

      return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });
    setFinalProducts(temp);
    setIsFilterOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] relative overflow-hidden">
      
      {/* --- 1. FILTER SIDE DRAWER --- */}
      <div className={`fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isFilterOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2"><FiFilter /> Filters</h2>
            <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors text-gray-500 hover:text-gray-800">
              <FiX size={24} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
              >
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Books</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Price Range (₹)</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-1/2 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" 
                />
                <input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-1/2 p-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" 
                />
              </div>
            </div>

            <button 
              onClick={applyFilters}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold mt-4 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all cursor-pointer active:scale-95"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* --- 2. SLIM SIDEBAR --- */}
      <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col transition-all hidden sm:flex">
        <div className="p-6 flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">C</div>
          <span className="font-bold text-gray-800 hidden lg:block text-lg">CampusMarket</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SideItem icon={<FiGrid />} label="Overview" active />
          <SideItem icon={<FiShoppingBag />} label="My Listings" />
          <SideItem icon={<FiMessageSquare />} label="Chats" />
          <SideItem icon={<FiBox />} label="Purchases" />
        </nav>
      </aside>

      {/* --- 3. MAIN CONTENT --- */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="relative hidden md:block w-96">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search textbooks, electronics..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyUp={(e) => e.key === "Enter" && applyFilters()}
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 text-sm outline-none" 
            />
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsFilterOpen(true)} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer">
              <FiFilter /> Filters
            </button>

            <button className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-indigo-100 cursor-pointer active:scale-95 transition-all">
              <FiPlus strokeWidth={3} /> Post Ad
            </button>

            <div className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full cursor-pointer transition-colors active:bg-gray-200">
              <FiShoppingCart size={22} />
              {cartCount > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">{cartCount}</span>}
            </div>

            <div className="flex items-center gap-3 border-l pl-4 border-gray-200 cursor-pointer">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold border-2 border-white shadow-sm hover:border-indigo-300 transition-all">
                PY
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
          
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-black text-gray-800 tracking-tight">Welcome, Pawan! </h2>
              <p className="text-gray-500 font-medium">Manage your campus shop and listings.</p>
            </div>
            {finalProducts.length !== products.length && (
               <button onClick={() => {setFinalProducts(products); setSearchQuery("");}} className="text-indigo-600 font-bold text-sm cursor-pointer">Clear Filters</button>
            )}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-5 cursor-pointer hover:shadow-md transition-shadow">
                <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-800">{stat.value}</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* PRODUCT GRID */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800">Featured Products ({finalProducts.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {finalProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all group cursor-pointer">
                  <div className="relative h-48 bg-gray-100 overflow-hidden">
                    <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      {product.status}
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="font-bold text-gray-800 mb-1 truncate">{product.name}</h4>
                    <p className="text-indigo-600 font-black text-lg mb-4">₹ {product.price}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setCartCount(prev => prev + 1);
                      }}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold hover:bg-indigo-600 transition-colors cursor-pointer active:scale-95"
                    >
                      <FiShoppingCart /> Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {finalProducts.length === 0 && (
              <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold italic">Bhai, koi product match nahi kar raha!</p>
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
};

const SideItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-all ${
    active ? 'bg-indigo-50 text-indigo-600 shadow-sm' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
  }`}>
    <span className="text-xl">{icon}</span>
    <span className="text-sm font-bold hidden lg:block">{label}</span>
  </div>
);

export default Dashboard;