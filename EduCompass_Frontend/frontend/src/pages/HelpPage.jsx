import React, { useState, useEffect } from 'react';
import { Search, University, Award, User, GitCompare, FileText, HelpCircle, ChevronDown, ChevronUp, Mail, Phone, ArrowRight, CheckCircle } from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const sections = [
    {
      icon: Search,
      title: "Getting Started",
      content: [
        {
          subtitle: "Welcome to EduCompass",
          text: "EduCompass is your comprehensive platform for discovering universities, exploring courses, and finding scholarships. Whether you're planning to study abroad or looking for local opportunities, we've got you covered."
        },
        {
          subtitle: "Creating Your Account",
          steps: [
            "Click 'Sign In' in the top navigation bar",
            "Enter your email and create a secure password",
            "Complete your profile with academic background and preferences",
            "Start exploring personalized recommendations"
          ]
        },
        {
          subtitle: "Setting Up Your Profile",
          text: "A complete profile helps us provide better recommendations. Include your academic qualifications, field of interest, budget range, and preferred study destinations. You can update your profile anytime from the Profile page."
        }
      ]
    },
    {
      icon: University,
      title: "Searching for Universities",
      content: [
        {
          subtitle: "Using the Search Feature",
          text: "The search bar on the homepage allows you to search by country, university name, or program. Simply type your query and press Enter or click the Search button."
        },
        {
          subtitle: "Filtering Results",
          steps: [
            "Use the quick filter buttons for common searches (Top Ranked, Affordable Tuition, STEM Programs)",
            "Apply advanced filters on the Universities page: country, tuition range, ranking, and course level",
            "Sort results by ranking, tuition fees, or alphabetically",
            "Save your favorite universities for quick access later"
          ]
        },
        {
          subtitle: "University Details",
          text: "Click on any university card to view detailed information including available programs, tuition fees, admission requirements, scholarship opportunities, campus facilities, and student reviews."
        }
      ]
    },
    {
      icon: Award,
      title: "Finding Scholarships",
      content: [
        {
          subtitle: "Browse Available Scholarships",
          text: "Navigate to the Scholarships page to explore funding opportunities. Scholarships are categorized by eligibility criteria, amount, deadline, and course level."
        },
        {
          subtitle: "Scholarship Recommendations",
          text: "Once you complete your profile, you'll receive personalized scholarship recommendations based on your academic background, field of study, and financial needs."
        },
        {
          subtitle: "Application Process",
          steps: [
            "Review scholarship eligibility requirements carefully",
            "Note the application deadline and required documents",
            "Click 'Apply' to be directed to the scholarship application page",
            "Track your applications from your Profile dashboard",
            "Set reminders for upcoming deadlines"
          ]
        }
      ]
    },
    {
      icon: User,
      title: "Managing Your Profile",
      content: [
        {
          subtitle: "Profile Information",
          text: "Your profile is the foundation for personalized recommendations. Keep it updated with your current academic status, test scores, work experience, and study preferences."
        },
        {
          subtitle: "Saved Items",
          text: "Save universities, courses, and scholarships to your profile for easy access. You can organize them into custom lists and add personal notes."
        },
        {
          subtitle: "Application Tracking",
          steps: [
            "Track all your university and scholarship applications in one place",
            "Update application status as you progress",
            "Upload and organize required documents",
            "Set reminders for important deadlines",
            "Receive notifications about application updates"
          ]
        }
      ]
    },
    {
      icon: GitCompare,
      title: "Comparing Universities",
      content: [
        {
          subtitle: "Comparison Tool",
          text: "Use our comparison feature to evaluate universities side-by-side. Compare tuition fees, rankings, programs offered, scholarship availability, and more."
        },
        {
          subtitle: "How to Compare",
          steps: [
            "Browse universities and click 'Add to Compare' on university cards",
            "Select 2-4 universities to compare",
            "View side-by-side comparison of key metrics",
            // "Export comparison as PDF for your records",
            "Share comparisons with family or advisors"
          ]
        }
      ]
    }
  ];

  const faqs = [
    {
      question: "Is EduCompass free to use?",
      answer: "Yes! EduCompass is completely free for students. You can search universities, explore courses, find scholarships, and manage your applications at no cost."
    },
    {
      question: "How accurate is the scholarship information?",
      answer: "We regularly update our scholarship database to ensure accuracy. However, we recommend verifying details directly with the university or scholarship provider before applying."
    },
    {
      question: "Can I apply to universities through EduCompass?",
      answer: "EduCompass helps you discover and research universities, but applications are submitted directly to each institution. We provide links to official application portals and guidance on the application process."
    },
    {
      question: "How do personalized recommendations work?",
      answer: "Our AI analyzes your profile information including academic background, test scores, field of interest, budget, and preferences to suggest universities, courses, and scholarships that match your criteria."
    },
    {
      question: "Can I save my searches and comparisons?",
      answer: "Yes! When you create an account, you can save universities, courses, and scholarships. You can also save search filters and comparison results for future reference."
    },
    {
      question: "How often is the university data updated?",
      answer: "We update our database regularly with the latest information from official sources. If you notice outdated information, please contact us at help@educompass.com.np."
    },
    {
      question: "Do you provide counseling services?",
      answer: "While we provide comprehensive information and tools to help you make informed decisions, we recommend consulting with education counselors for personalized guidance on your specific situation."
    },
    {
      question: "What countries and universities do you cover?",
      answer: "EduCompass covers universities from over 50 countries worldwide, including popular study destinations like the USA, UK, Canada, Australia, Germany, and more. We're constantly expanding our database."
    }
  ];

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sectionElements = sections.map((_, idx) => 
        document.getElementById(`section-${idx}`)
      );
      
      const scrollPosition = window.scrollY + 200;
      
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(i);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections.length]);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-amber-50">
      {/* Header */}
      <div 
        className={`bg-gradient-to-r from-[${NAVY}] to-blue-900 text-white py-16 px-6 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block p-4 bg-white/10 rounded-full mb-4 backdrop-blur-sm animate-bounce">
            <HelpCircle size={48} />
          </div>
          <h1 className="text-5xl font-bold mb-4">Help & Documentation</h1>
          <p className="text-xl text-blue-100">
            Everything you need to know about using EduCompass
          </p>
        </div>
      </div>

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex gap-8">
          {/* Left Sidebar Navigation */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 backdrop-blur-sm bg-white/95">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Quick Navigation</h2>
                <nav className="space-y-2">
                  {sections.map((section, idx) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          document.getElementById(`section-${idx}`)?.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                          });
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 text-left ${
                          activeSection === idx
                            ? 'bg-[#1a3a52] text-white shadow-lg transform scale-105'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:scale-102'
                        }`}
                      >
                        <Icon size={18} className="flex-shrink-0" />
                        <span className="text-sm font-medium">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {/* Guide Sections */}
            {sections.map((section, idx) => {
              const Icon = section.icon;
              return (
                <div
                  key={idx}
                  id={`section-${idx}`}
                  className={`mb-12 transition-all duration-700 transform ${
                    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                    <div className="bg-gradient-to-r from-[#1a3a52] to-blue-800 text-white p-6">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                          <Icon size={28} />
                        </div>
                        <h2 className="text-3xl font-bold">{section.title}</h2>
                      </div>
                    </div>
                    <div className="p-8 space-y-6">
                      {section.content.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          onMouseEnter={() => setHoveredCard(`${idx}-${itemIdx}`)}
                          onMouseLeave={() => setHoveredCard(null)}
                          className={`p-6 rounded-xl transition-all duration-300 transform ${
                            hoveredCard === `${idx}-${itemIdx}`
                              ? 'bg-gradient-to-r from-blue-50 to-amber-50 shadow-lg scale-[1.02] border-l-4 border-[#d4af37]'
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <h3 className={`text-xl font-semibold mb-3 flex items-center gap-2 transition-colors ${
                            hoveredCard === `${idx}-${itemIdx}` ? 'text-[#1a3a52]' : 'text-gray-800'
                          }`}>
                            {hoveredCard === `${idx}-${itemIdx}` && (
                              <ArrowRight size={20} className="animate-pulse" style={{ color: GOLD }} />
                            )}
                            {item.subtitle}
                          </h3>
                          {item.text && (
                            <p className="text-gray-700 leading-relaxed">{item.text}</p>
                          )}
                          {item.steps && (
                            <ol className="space-y-3 mt-4">
                              {item.steps.map((step, stepIdx) => (
                                <li
                                  key={stepIdx}
                                  className="flex items-start gap-3 group transition-all duration-300 hover:translate-x-2"
                                >
                                  <span
                                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white transition-all duration-300 group-hover:scale-110"
                                    style={{ backgroundColor: hoveredCard === `${idx}-${itemIdx}` ? GOLD : NAVY }}
                                  >
                                    {stepIdx + 1}
                                  </span>
                                  <span className="text-gray-700 pt-0.5">{step}</span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* FAQ Section */}
            <div className={`mb-12 transition-all duration-1000 transform ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#1a3a52] to-blue-800 text-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                      <HelpCircle size={28} />
                    </div>
                    <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                  </div>
                </div>
                <div className="divide-y divide-gray-200">
                  {faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className={`transition-all duration-300 ${
                        openFaq === idx ? 'bg-gradient-to-r from-blue-50 to-amber-50' : 'bg-white hover:bg-gray-50'
                      }`}
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        className="w-full px-8 py-6 flex items-center justify-between text-left group"
                      >
                        <span className={`font-semibold text-lg transition-colors ${
                          openFaq === idx ? 'text-[#1a3a52]' : 'text-gray-800 group-hover:text-blue-600'
                        }`}>
                          {faq.question}
                        </span>
                        <div className={`transition-all duration-300 transform ${
                          openFaq === idx ? 'rotate-180 scale-110' : 'group-hover:scale-110'
                        }`}>
                          {openFaq === idx ? (
                            <ChevronUp size={24} style={{ color: GOLD }} />
                          ) : (
                            <ChevronDown size={24} className="text-gray-400 group-hover:text-blue-600" />
                          )}
                        </div>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="px-8 pb-6">
                          <div className="flex items-start gap-3">
                            <CheckCircle size={20} className="flex-shrink-0 mt-1" style={{ color: GOLD }} />
                            <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Support */}
            <div className={`bg-gradient-to-r from-[#1a3a52] to-blue-900 rounded-2xl shadow-2xl overflow-hidden transition-all duration-1000 transform hover:scale-[1.02] ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              <div className="p-8 text-white text-center">
                <div className="inline-block p-4 bg-white/10 rounded-full mb-4 backdrop-blur-sm animate-pulse">
                  <Mail size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-2">Still Need Help?</h2>
                <p className="text-blue-100 mb-8 text-lg">
                  Our support team is here to assist you
                </p>
                <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  <a
                    href="mailto:help@educompass.com.np"
                    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
                  >
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <div className="p-3 rounded-full group-hover:animate-bounce" style={{ backgroundColor: GOLD }}>
                        <Mail size={24} className="text-white" />
                      </div>
                    </div>
                    <h3 className="font-bold text-xl mb-2">Email Support</h3>
                    <p className="text-lg mb-1 group-hover:underline" style={{ color: GOLD }}>
                      help@educompass.com.np
                    </p>
                    <p className="text-sm text-blue-200">
                      We typically respond within 24 hours
                    </p>
                  </a>
                  <a
                    href="tel:01-4282299"
                    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
                  >
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <div className="p-3 rounded-full group-hover:animate-bounce" style={{ backgroundColor: GOLD }}>
                        <Phone size={24} className="text-white" />
                      </div>
                    </div>
                    <h3 className="font-bold text-xl mb-2">Phone Support</h3>
                    <p className="text-lg mb-1 group-hover:underline" style={{ color: GOLD }}>
                      01-4282299
                    </p>
                    <p className="text-sm text-blue-200">
                      Mon - Fri: 9:00 AM - 5:00 PM
                    </p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}