import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Award, 
  Building2, 
  Globe, 
  DollarSign,
  HelpCircle,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);

  const categories = [
    { id: 'All', icon: HelpCircle },
    { id: 'General', icon: Globe },
    { id: 'Applications', icon: BookOpen },
    { id: 'Scholarships', icon: Award },
    { id: 'Costs', icon: DollarSign },
  ];

  const faqs = [
    {
      category: 'General',
      question: "What is EduCompass and how does it help students?",
      answer: "EduCompass is a comprehensive information hub designed for students aiming to study abroad. We aggregate data on top universities (like University of Tokyo or Kyoto University), course details, tuition fees, and scholarship opportunities to help you make informed decisions about your global education."
    },
    {
      category: 'Applications',
      question: "How do I apply for a course I found on EduCompass?",
      answer: "When you find a course (like a Master of International Relations), you can click the 'Apply Now' button. EduCompass will securely redirect you to the official university portal where you can submit your formal application directly to the institution."
    },
    {
      category: 'Scholarships',
      question: "Are the scholarship deadlines accurate?",
      answer: "Yes, we track major deadlines such as the International Major Entrance Scholarship (Dec 1) and Vanier Canada Graduate Scholarships (Nov 1). However, we always recommend checking the 'Provider' link to confirm the exact date as universities may update them."
    },
    {
      category: 'Costs',
      question: "What is the difference between tuition fees and living costs?",
      answer: "Tuition fees (ranging from $4,800 to $7,000+ per year in our database) cover your academic instruction. Living costs include housing, food, and insurance. For example, in Tokyo, Japan, we estimate annual living costs between $10,000 and $15,000 depending on your lifestyle."
    },
    {
      category: 'Applications',
      question: "What are the typical language requirements for international students?",
      answer: "Requirements vary by country and institution. Most universities require English proficiency (IELTS/TOEFL) or Japanese proficiency (JLPT) for institutions in Japan. You can find specific requirements in the 'Requirements' section of each course page."
    },
    {
      category: 'Scholarships',
      question: "Can I apply for multiple scholarships?",
      answer: "Absolutely! You can apply for university-specific scholarships (like IMES) as well as government-funded ones (like Australia Awards or Vanier CGS). EduCompass allows you to save these to your profile so you can track multiple deadlines simultaneously."
    },
    {
      category: 'General',
      question: "How is the university ranking determined?",
      answer: "We use global academic ranking data (like the rankings showing University of Tokyo at #23 and Kyoto University at #36) to give you an idea of the institution's global standing in research and innovation."
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="text-white py-16" style={{background: 'linear-gradient(to right, #1a3a52, #2a4a62)'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Find answers to common questions about studying abroad, applications, 
            and scholarship opportunities.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white-400" size={20} />
            <input
              type="text"
              placeholder="Search for answers..."
              className="w-full pl-12 pr-4 py-4 rounded-xl text-white-900 outline-none shadow-lg transition-all"
              style={{}}
              onFocus={(e) => {
                e.target.style.boxShadow = '0 0 0 2px #d4af37';
              }}
              onBlur={(e) => {
                e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Categories */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4 px-2">Categories</h3>
              <div className="space-y-1">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'text-white shadow-md'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                      style={isActive ? {backgroundColor: '#1a3a52'} : {}}
                    >
                      <Icon size={18} />
                      <span className="font-medium">{cat.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="lg:w-3/4 space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden transition-all"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#d4af37';
                    e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span 
                        className="p-2 rounded-lg"
                        style={{
                          backgroundColor: openIndex === index ? '#d4af37' : '#f0f9ff',
                          color: openIndex === index ? 'white' : '#1a3a52'
                        }}
                      >
                        {faq.category === 'General' && <Globe size={18} />}
                        {faq.category === 'Applications' && <BookOpen size={18} />}
                        {faq.category === 'Scholarships' && <Award size={18} />}
                        {faq.category === 'Costs' && <DollarSign size={18} />}
                      </span>
                      <span className="font-semibold text-gray-900">{faq.question}</span>
                    </div>
                    {openIndex === index ? (
                      <ChevronUp className="text-gray-400" size={20} />
                    ) : (
                      <ChevronDown className="text-gray-400" size={20} />
                    )}
                  </button>
                  
                  {openIndex === index && (
                    <div className="px-5 pb-5 ml-14">
                      <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <HelpCircle size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No results found</h3>
                <p className="text-gray-500">Try adjusting your search or category filters.</p>
              </div>
            )}

            {/* Support CTA */}
            {/* <div className="mt-12 rounded-2xl p-8 border flex flex-col md:flex-row items-center justify-between gap-6" style={{backgroundColor: '#fffef7', borderColor: '#d4af37'}}>
              <div className="flex items-center gap-4">
                <div className="p-3 text-white rounded-full" style={{backgroundColor: '#1a3a52'}}>
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Still have questions?</h4>
                  <p className="text-gray-600">Our team is here to help you navigate your journey.</p>
                </div>
              </div>
              <button 
                className="text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2"
                style={{backgroundColor: '#1a3a52'}}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#2a4a62';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#1a3a52';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
                onClick={() => window.location.href = 'mailto:support@educompass.com'}
              >
                Contact Support
                <ExternalLink size={16} />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}