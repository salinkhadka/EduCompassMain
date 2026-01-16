import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Clock,
  DollarSign,
  CheckCircle2,
  Building2,
  MapPin,
  Award,
  ArrowLeft,
  ExternalLink,
  Calendar,
  BookOpen,
  TrendingUp
} from 'lucide-react';

import { useCourseById, useCoursesByUniversity } from '../hooks/useCourses';
import { useScholarshipsByCourse } from '../hooks/useScholarships';

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [toast, setToast] = useState(null);

  // Fetch course details
  const { data: courseData, isLoading: courseLoading, error: courseError } = useCourseById(id);
  
  // Handle both single object and array responses
  let course = null;
  let university = null;

  if (courseData?.data) {
    if (Array.isArray(courseData.data)) {
      course = courseData.data.length > 0 ? courseData.data[0] : null;
    } else {
      course = courseData.data;
    }
    
    // Extract university
    if (course) {
      if (typeof course.universityId === 'object' && course.universityId !== null) {
        university = course.universityId;
      }
    }
  }

  // Get the university ID for fetching related courses
  const universityIdString = university?._id || (typeof course?.universityId === 'string' ? course.universityId : null);

  // Fetch other courses from same university
  const { data: relatedCoursesData } = useCoursesByUniversity(universityIdString);
  const allCourses = relatedCoursesData?.data || [];
  const relatedCourses = allCourses.filter(c => c._id !== id).slice(0, 3);

  // Fetch scholarships applicable to this course
  const { data: scholarshipsData } = useScholarshipsByCourse(id);
  const applicableScholarships = scholarshipsData?.data || [];

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Handler for external university website navigation
  const handleUniversityWebsiteRedirect = () => {
    if (university?.website) {
      // Ensure the URL has a protocol
      const targetUrl = university.website.startsWith('http') 
        ? university.website 
        : `https://${university.website}`;
      
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    } else {
      showToast('University website link not available at the moment.');
    }
  };

  // Scroll spy for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'requirements', 'costs', 'scholarships'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Calculate total program cost
  const calculateTotalCost = () => {
    if (!course?.tuitionFee || !course?.duration) return 0;
    const durationMatch = course.duration.match(/\d+/);
    const years = durationMatch ? parseInt(durationMatch[0]) : 0;
    return course.tuitionFee * years;
  };

  if (courseLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3a52] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading course details...</p>
        </div>
      </div>
    );
  }

  if (courseError || !course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <BookOpen size={64} className="mx-auto text-gray-400 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {courseError ? 'Error Loading Course' : 'Course Not Found'}
            </h2>
            <p className="text-gray-600">
              {courseError 
                ? 'We encountered an error loading this course. Please try again later.' 
                : 'The course you are looking for does not exist or has been removed.'}
            </p>
          </div>
          <button
            onClick={() => navigate('/universities')}
            className="bg-[#1a3a52] text-white px-6 py-3 rounded-lg hover:bg-[#142d3f] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Browse Universities
          </button>
        </div>
      </div>
    );
  }

  const levelDisplay = course.level === 'UG' ? 'Undergraduate' : 
                       course.level === 'PG' ? 'Postgraduate' : course.level;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
            <button onClick={() => navigate('/')} className="hover:text-[#1a3a52] transition-colors">
              Home
            </button>
            <span>/</span>
            <button onClick={() => navigate('/universities')} className="hover:text-[#1a3a52] transition-colors">
              Universities
            </button>
            {university && (
              <>
                <span>/</span>
                <button
                  onClick={() => navigate(`/universities/${university._id}`)}
                  className="hover:text-[#1a3a52] transition-colors"
                >
                  {university.name}
                </button>
              </>
            )}
            <span>/</span>
            <span className="text-gray-900 font-medium">{course.name}</span>
          </div>
        </div>
      </div>

      {/* Back Button */}
      {university && (
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <button
              onClick={() => navigate(`/universities/${university._id}`)}
              className="flex items-center gap-2 text-[#1a3a52] hover:text-[#142d3f] font-medium transition-colors"
            >
              <ArrowLeft size={18} />
              Back to {university.name}
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#1a3a52] to-[#0f2335] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="px-3 py-1 bg-[#d4af37] text-white rounded-full text-sm font-medium">
                  {levelDisplay}
                </span>
                {course.field && (
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {course.field}
                  </span>
                )}
                {course.duration && (
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium flex items-center gap-1">
                    <Clock size={14} />
                    {course.duration}
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">{course.name}</h1>
              {university && (
                <button
                  onClick={() => navigate(`/universities/${university._id}`)}
                  className="flex items-center gap-2 text-blue-100 hover:text-white transition-colors mb-4"
                >
                  <Building2 size={18} />
                  <span className="underline">{university.name}</span>
                </button>
              )}
            </div>

            {course.tuitionFee && (
              <div className="bg-white text-gray-900 rounded-xl p-6 shadow-xl w-full lg:w-auto lg:min-w-[240px]">
                <div className="text-sm text-gray-600 mb-1">Annual Tuition</div>
                <div className="text-3xl font-bold text-[#d4af37]">
                  ${course.tuitionFee.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500 mt-1">per year</div>
                <button 
                  onClick={handleUniversityWebsiteRedirect}
                  className="w-full bg-[#1a3a52] text-white px-4 py-3 rounded-lg hover:bg-[#142d3f] transition-colors font-medium mt-4 flex items-center justify-center gap-2"
                >
                  Apply Now
                  <ExternalLink size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Navigation */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <h3 className="font-semibold text-gray-900 mb-3 text-sm">On this page</h3>
                <nav className="space-y-1">
                  {[
                    { id: 'overview', label: 'Overview', icon: BookOpen },
                    { id: 'requirements', label: 'Requirements', icon: CheckCircle2 },
                    { id: 'costs', label: 'Tuition & Costs', icon: DollarSign },
                    { id: 'scholarships', label: 'Scholarships', icon: Award }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm ${
                          activeSection === item.id
                            ? 'bg-[#1a3a52]/10 text-[#1a3a52] font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={16} />
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-6 space-y-6">
            <div id="overview" className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="text-[#1a3a52]" size={28} />
                Program Overview
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {course.overview || 'No overview available for this program.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {course.duration && (
                  <div className="bg-[#1a3a52]/5 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Duration</div>
                    <div className="font-semibold text-gray-900">{course.duration}</div>
                  </div>
                )}
                <div className="bg-[#d4af37]/10 rounded-lg p-4">
                  <div className="text-sm text-gray-600 mb-1">Level</div>
                  <div className="font-semibold text-gray-900">{levelDisplay}</div>
                </div>
              </div>
            </div>

            {course.requirements && course.requirements.length > 0 && (
              <div id="requirements" className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CheckCircle2 className="text-[#1a3a52]" size={28} />
                  Admission Requirements
                </h2>
                <div className="space-y-3">
                  {course.requirements.map((req, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <CheckCircle2 size={20} className="text-[#d4af37] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div id="costs" className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <DollarSign className="text-[#1a3a52]" size={28} />
                Tuition & Costs
              </h2>
              <div className="space-y-4">
                {course.tuitionFee && (
                  <div className="bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/10 rounded-lg p-6 border-2 border-[#d4af37]/30">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="text-sm text-gray-600 mb-1">Annual Tuition Fee</div>
                        <div className="text-3xl font-bold text-[#d4af37]">
                          ${course.tuitionFee.toLocaleString()}
                        </div>
                      </div>
                      <TrendingUp className="text-[#d4af37]" size={32} />
                    </div>
                    {course.duration && (
                      <div className="text-sm text-gray-600 mt-3">
                        Total program cost: ${calculateTotalCost().toLocaleString()}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div id="scholarships" className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Award className="text-[#d4af37]" size={28} />
                Available Scholarships
              </h2>
              {applicableScholarships.length > 0 ? (
                <div className="space-y-4">
                  {applicableScholarships.map((scholarship) => (
                    <div key={scholarship._id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#d4af37] transition-all">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg mb-2">{scholarship.name}</h3>
                          <div className="text-[#d4af37] font-semibold mb-2">{scholarship.amount}</div>
                        </div>
                        <button onClick={() => navigate(`/scholarships/${scholarship._id}`)} className="bg-[#1a3a52] text-white px-4 py-2 rounded-lg hover:bg-[#142d3f] font-medium">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">No specific scholarships listed for this program.</p>
              )}
            </div>

            {/* Related Courses */}
            {relatedCourses.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <GraduationCap className="text-[#1a3a52]" size={28} />
                  Other Programs at {university?.name}
                </h2>
                <div className="space-y-4">
                  {relatedCourses.map((relatedCourse) => (
                    <button
                      key={relatedCourse._id}
                      onClick={() => { navigate(`/courses/${relatedCourse._id}`); window.scrollTo(0, 0); }}
                      className="w-full text-left border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#1a3a52] transition-all"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">{relatedCourse.name}</h3>
                          <span className="text-sm text-gray-600">{relatedCourse.duration} • {relatedCourse.level}</span>
                        </div>
                        <div className="text-[#d4af37] font-bold">${relatedCourse.tuitionFee?.toLocaleString()}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              {university && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">About the University</h3>
                  <div className="mb-4">
                    <div className="font-semibold text-gray-900 text-lg mb-2">{university.name}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={14} />
                      {[university.city, university.country].filter(Boolean).join(', ')}
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/universities/${university._id}`)}
                    className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium flex items-center justify-center gap-2"
                  >
                    View University
                  </button>
                </div>
              )}

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-[#1a3a52]/10 to-[#1a3a52]/5 rounded-xl p-6 border border-[#1a3a52]/20">
                <h3 className="font-semibold text-gray-900 mb-3">Ready to Apply?</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Start your application directly on the university's official portal.
                </p>
                <button 
                  onClick={handleUniversityWebsiteRedirect}
                  className="w-full bg-[#1a3a52] text-white px-4 py-3 rounded-lg hover:bg-[#142d3f] transition-colors font-medium mb-3 flex items-center justify-center gap-2"
                >
                  Apply Now
                  <ExternalLink size={16} />
                </button>
                <button 
                  onClick={handleUniversityWebsiteRedirect}
                  className="w-full border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  Request Information
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1a3a52] text-white px-6 py-3 rounded-lg shadow-lg z-50 max-w-md mx-4">
          {toast}
        </div>
      )}
    </div>
  );
}