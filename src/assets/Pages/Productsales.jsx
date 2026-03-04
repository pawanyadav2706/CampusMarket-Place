import React, { useState } from 'react';

const Productsales = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    listingType: 'Sell',
    rentalPeriod: 'Daily'
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navbar Mockup */}
      <nav className="bg-white border-b px-6 py-3 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3 cursor-pointer group">
  {/* Logo Container */}
  <div className="relative flex items-center justify-center">
    <img 
      src="/Gemini_Generated_Image_jwh6zujwh6zujwh6.png"  
      alt="Campus Marketplace Logo"  
      className="w-10 h-10 rounded-md object-cover shadow-sm transition-transform group-hover:scale-105"
    />
  </div>

  {/* Brand Text */}
  <span className="text-gray-900 font-bold text-xl tracking-tight">
    Campus Marketplace
  </span>
</div>
        <div className="flex gap-6 text-sm font-medium text-gray-600">
          <button className="hover:text-blue-600 cursor-pointer transition-colors">Home</button>
          <button className="hover:text-blue-600 cursor-pointer transition-colors">Categories</button>
          <button className="text-blue-600 border-b-2 border-blue-600 pb-1 cursor-pointer">Sell Item</button>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto py-10 px-4">
        {/* Progress Header */}
        <div className="mb-8 text-center">
          <div className="flex justify-between text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wide">
            <span>Step 1: Item Details</span>
            <span>40% Complete</span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-2 rounded-full w-[40%] transition-all duration-500"></div>
          </div>
          <h1 className="text-3xl font-extrabold mt-6">List a New Item</h1>
          <p className="text-gray-500 mt-2 text-sm md:text-base">Post your item to reach thousands of students on campus.</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <form className="space-y-6">
            
            {/* Listing Type Toggle */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Listing Type</label>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, listingType: 'Sell'})}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${formData.listingType === 'Sell' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
                >
                  💵 Sell Item
                </button>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, listingType: 'Rent'})}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${formData.listingType === 'Rent' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
                >
                  🗓️ Rent Out
                </button>
              </div>
            </div>

            {/* Dynamic Rent Out Section - Only shows if Rent Out is selected */}
            {formData.listingType === 'Rent' && (
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-sm font-bold text-blue-800 mb-2">Rental Duration</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Daily', 'Weekly', 'Monthly'].map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setFormData({...formData, rentalPeriod: period})}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all cursor-pointer ${formData.rentalPeriod === period ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-100'}`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-blue-600 mt-2 font-medium italic">*Set the price according to the selected duration.</p>
              </div>
            )}

            {/* Item Title */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Item Title</label>
              <input 
                type="text" 
                placeholder="e.g. Calculus Textbook, Dorm Lamp"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-text"
              />
            </div>

            {/* Category & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none appearance-none bg-white cursor-pointer">
                  <option>Select category</option>
                  <option>Books</option>
                  <option>Electronics</option>
                  <option>Furniture</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Price {formData.listingType === 'Rent' ? `(${formData.rentalPeriod})` : ''}</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-gray-500 font-medium">$</span>
                  <input 
                    type="number" 
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none cursor-text"
                  />
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Photos</label>
              <div className="border-2 border-dashed border-purple-200 rounded-2xl p-10 flex flex-col items-center justify-center bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-purple-200 text-purple-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  📷
                </div>
                <p className="font-bold text-gray-700">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">High-quality photos help items sell faster (Max 5MB)</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Description (Optional)</label>
              <textarea 
                rows="4"
                placeholder="Mention condition, age, or any flaws..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none cursor-text"
              ></textarea>
            </div>

            {/* Post Button */}
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer">
              🚀 Post Listing
            </button>
            
            <p className="text-[10px] text-center text-gray-400">
              By posting, you agree to the Campus Marketplace <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Community Guidelines</span>.
            </p>
          </form>
        </div>
      </div>
      
      <footer className="py-10 text-center text-gray-400 text-sm">
        © 2024 Campus Marketplace. Exclusive to University Students.
      </footer>
    </div>
  );
};

export default Productsales;