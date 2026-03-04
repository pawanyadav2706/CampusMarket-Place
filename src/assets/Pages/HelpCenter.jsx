import React, { useState } from 'react';
import { Search, Book, MessageCircle, FileText, ChevronRight, LifeBuoy } from 'lucide-react';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { title: 'Getting Started', icon: <Book className="w-6 h-6" />, articles: 12, color: 'bg-blue-50 text-blue-600' },
    { title: 'Account & Billing', icon: <FileText className="w-6 h-6" />, articles: 8, color: 'bg-purple-50 text-purple-600' },
    { title: 'Technical Support', icon: <LifeBuoy className="w-6 h-6" />, articles: 15, color: 'bg-green-50 text-green-600' },
  ];

  const faqs = [
    { question: "How do I reset my password?", answer: "Go to Settings > Security and click 'Reset Password'." },
    { question: "Can I upgrade my plan later?", answer: "Yes, you can upgrade at any time from your billing dashboard." },
    { question: "Where can I find my API keys?", answer: "API keys are located in the Developer tab of your workspace." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      {/* Hero Section */}
      <header className="bg-white border-b border-gray-200 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">How can we help you today?</h1>
          <p className="text-lg text-slate-600 mb-8">Search our knowledge base or browse categories below.</p>
          
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for articles, guides, and more..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-12 px-4">
        {/* Category Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {categories.map((cat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <div className={`w-12 h-12 ${cat.color} rounded-lg flex items-center justify-center mb-4`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{cat.articles} articles in this collection</p>
              <span className="text-blue-600 font-medium flex items-center text-sm group-hover:underline">
                Browse Collection <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          ))}
        </section>

        {/* FAQ Section */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details key={index} className="group bg-white border border-gray-200 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-medium hover:bg-gray-50">
                  {faq.question}
                  <ChevronRight className="w-5 h-5 transition-transform group-open:rotate-90 text-gray-400" />
                </summary>
                <div className="px-5 pb-5 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Footer Support CTA */}
        <section className="mt-20 text-center bg-blue-600 rounded-3xl p-10 text-white">
          <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl font-bold mb-2">Still need help?</h2>
          <p className="mb-6 opacity-90">Our support team is available 24/7 to assist you.</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors">
            Contact Support
          </button>
        </section>
      </main>
    </div>
  );
};

export default HelpCenter;    