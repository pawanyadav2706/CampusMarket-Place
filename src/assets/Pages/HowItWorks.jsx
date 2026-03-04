import React from 'react';
import { ArrowLeft, Search, ShoppingBag, MessageCircle, ShieldCheck, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HowItWorks = () => {
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      icon: <Search className="w-8 h-8 text-blue-600" />,
      title: "Find What You Need",
      description: "Search for textbooks, electronics, or dorm essentials listed by fellow students on your campus.",
      color: "bg-blue-50"
    },
    {
      id: 2,
      icon: <MessageCircle className="w-8 h-8 text-green-600" />,
      title: "Connect with Sellers",
      description: "Chat directly with the student selling the item to ask questions or negotiate the price safely.",
      color: "bg-green-50"
    },
    {
      id: 3,
      icon: <ShieldCheck className="w-8 h-8 text-purple-600" />,
      title: "Meet & Exchange",
      description: "Meet at a safe, verified campus location like the Library or Student Union to complete your purchase.",
      color: "bg-purple-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Top Navigation */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')} 
            className="flex items-center cursor-pointer gap-2 text-slate-600 hover:text-blue-600 transition-all font-bold group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform"  />
             Back to Marketplace
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-black text-xl tracking-tight italic">CampusCart</span>
          </div>
        </div>
      </nav>

      {/* Hero Section - Matching image_6fa7bf.png style */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold mb-6 border border-blue-100">
            <ShieldCheck className="w-4 h-4" />
            VERIFIED CAMPUS PROCESS
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-tight">
            How it <span className="text-blue-600">Works.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10">
            The simplest and safest way to trade within your university community. No strangers, no shipping, just campus deals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => navigate('/all-products')}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group"
            >
              Start Shopping
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step) => (
              <div key={step.id} className="relative group">
                <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-slate-800">{step.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>
                {step.id !== 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 z-10">
                    <ChevronRight className="w-12 h-12 text-slate-200" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Banner */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[40px] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black mb-6">Safety is our Priority 🛡️</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
              We verify every user with their university email to ensure you are only trading with real students from your campus.
            </p>
            <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all">
              Learn about Verification
            </button>
          </div>
          {/* Decorative Background Circles */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;