import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, Globe, Award, TrendingUp, Sparkles, Building2, MapPin, Clock, DollarSign, GraduationCap, Star } from 'lucide-react';
import { useUniversities } from '../hooks/useUniversities';
import { useAllRecommendations } from '../hooks/useRecommendations';
import { AuthContext } from '../auth/AuthProvider';
import Footer from '../components/footer.jsx';

// --- Color Constants ---
const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { isAuthenticated } = useContext(AuthContext);

  // Fetch top 3 universities by ranking
  const { data: topUniversitiesData } = useUniversities({ 
    sort: 'ranking_asc', 
    limit: 3 
  });

  // Fetch recommendations (if authenticated)
  const { data: recommendationsData, isLoading: recommendationsLoading } = useAllRecommendations();
  
  const recommendedUniversities = (recommendationsData?.data?.universities || []).slice(0, 3);
  const recommendedCourses = (recommendationsData?.data?.courses || []).slice(0, 3);
  const recommendedScholarships = (recommendationsData?.data?.scholarships || []).slice(0, 3);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/universities?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const quickLinks = [
    { label: 'Top ranked', icon: TrendingUp, filter: 'sort=ranking_asc' },
    { label: 'Affordable tuition', icon: BookOpen, filter: 'maxTuition=10000' },
    { label: 'STEM programs', icon: Award, filter: 'field=Computer Science' },
    { label: 'Post-study work', icon: Globe, filter: 'tag=post-study-work' }
  ];

  const featuredUniversities = topUniversitiesData?.data || [];

  const getLevelName = (level) => {
    if (level === "UG") return "Undergraduate";
    if (level === "PG") return "Postgraduate";
    return level;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col">
      <div className="flex-1">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl font-bold mb-4 leading-tight" style={{ color: NAVY }}>
                Find the right university.<br />
                Navigate scholarships with confidence.
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Search thousands of programs, compare universities side by side, and track scholarships in one place.
              </p>

              {/* Search Bar */}
              <div className="mb-6">
                <div className="flex items-center bg-white border-2 rounded-xl px-4 py-3 focus-within:border-blue-500 transition-colors shadow-sm" style={{ borderColor: '#d1d5db' }}>
                  <Search className="text-gray-400 mr-3" size={20} />
                  <input
                    type="text"
                    placeholder="Search by country, university, or program"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1 outline-none text-gray-700"
                  />
                  <button
                    onClick={handleSearch}
                    className="text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
                    style={{ backgroundColor: NAVY }}
                  >
                    Search
                  </button>
                </div>
              </div>

              {/* Quick Links */}
              <div className="flex flex-wrap gap-3 mb-8">
                {quickLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => navigate(`/universities?${link.filter}`)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                      style={{ borderColor: GOLD, color: NAVY }}
                    >
                      <Icon size={16} />
                      {link.label}
                    </button>
                  );
                })}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => navigate('/universities')}
                className="flex items-center gap-2 text-white px-6 py-3 rounded-xl hover:opacity-90 transition-opacity font-medium shadow-md"
                style={{ backgroundColor: NAVY }}
              >
                Get started
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-orange-100 rounded-2xl p-8 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop"
                  alt="Students studying"
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured Universities Section */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold mb-8" style={{ color: NAVY }}>Featured universities</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredUniversities.length > 0 ? (
              featuredUniversities.map((uni) => (
                <div
                  key={uni._id}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/universities/${uni._id}`)}
                >
                  {/* University Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 font-bold">
                      {uni.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold mb-1" style={{ color: NAVY }}>{uni.name}</h3>
                      <p className="text-sm text-gray-500">{uni.city}, {uni.country}</p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {uni.level && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        {uni.level}
                      </span>
                    )}
                    {uni.scholarshipAvailability && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#fffdf5', color: NAVY, border: `1px solid ${GOLD}` }}>
                        Scholarships {uni.scholarshipAvailability}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>
                      <span className="font-medium" style={{ color: NAVY }}>Average tuition:</span>{' '}
                      ${uni.tuitionMin?.toLocaleString() || 0} - ${uni.tuitionMax?.toLocaleString() || 0} / year
                    </p>
                    {uni.ranking && (
                      <p>
                        <span className="font-medium" style={{ color: NAVY }}>Ranking:</span> #{uni.ranking}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center text-gray-500">
                Loading featured universities...
              </div>
            )}
          </div>
        </div>

        {/* Recommended Section (Only if authenticated) */}
        {isAuthenticated && !recommendationsLoading && (
          <>
            {/* Recommended Universities */}
            {recommendedUniversities.length > 0 && (
              <div className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: NAVY }}>
                    <Sparkles size={24} style={{ color: GOLD }} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold" style={{ color: NAVY }}>
                      Recommended Universities for You
                    </h2>
                    <p className="text-gray-600 text-sm">Based on your profile and preferences</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendedUniversities.map((uni) => (
                    <div
                      key={uni._id}
                      onClick={() => navigate(`/universities/${uni._id}`)}
                      className="relative bg-white rounded-xl border p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                      style={{ borderLeft: `5px solid ${GOLD}`, borderColor: '#e5e7eb' }}
                    >
                      {/* Match Badge */}
                      <div 
                        className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                        style={{ backgroundColor: NAVY }}
                      >
                        <Star size={12} fill="currentColor" className="text-yellow-400" />
                        <span>{Math.round(uni.recommendationScore)}% Match</span>
                      </div>

                      <div className="flex items-start gap-3 mb-4 mt-2">
                        <div className="p-2 bg-gray-50 rounded-lg border border-gray-100">
                          <Building2 size={24} style={{ color: NAVY }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg line-clamp-2 mb-1" style={{ color: NAVY }}>
                            {uni.name}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <MapPin size={12} />
                            {uni.city}, {uni.country}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Tuition / year</span>
                          <span className="font-bold" style={{ color: NAVY }}>
                            ${uni.tuitionMin?.toLocaleString() || 0}+
                          </span>
                        </div>
                        {uni.ranking && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 flex items-center gap-1">
                              <Award size={14} style={{ color: GOLD }} />
                              Ranking
                            </span>
                            <span className="font-semibold" style={{ color: NAVY }}>#{uni.ranking}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6">
                  <button
                    onClick={() => navigate('/universities')}
                    className="text-sm font-medium hover:underline"
                    style={{ color: NAVY }}
                  >
                    View all recommendations →
                  </button>
                </div>
              </div>
            )}

            {/* Recommended Courses */}
            {recommendedCourses.length > 0 && (
              <div className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: NAVY }}>
                    <Sparkles size={24} style={{ color: GOLD }} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold" style={{ color: NAVY }}>
                      Recommended Courses for You
                    </h2>
                    <p className="text-gray-600 text-sm">Programs matching your field of study</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendedCourses.map((course) => (
                    <div
                      key={course._id}
                      onClick={() => navigate(`/courses/${course._id}`)}
                      className="relative bg-white rounded-xl border p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                      style={{ borderLeft: `5px solid ${GOLD}`, borderColor: '#e5e7eb' }}
                    >
                      {/* Match Badge */}
                      <div 
                        className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                        style={{ backgroundColor: NAVY }}
                      >
                        <Star size={12} fill="currentColor" className="text-yellow-400" />
                        <span>{Math.round(course.recommendationScore)}% Match</span>
                      </div>

                      <div className="mb-4 mt-2">
                        <h3 className="text-lg font-bold mb-2 line-clamp-2" style={{ color: NAVY }}>
                          {course.name}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                            {getLevelName(course.level)}
                          </span>
                          {course.field && (
                            <span 
                              className="px-2.5 py-0.5 rounded text-xs font-medium border"
                              style={{ borderColor: GOLD, color: NAVY, backgroundColor: '#fffdf5' }}
                            >
                              {course.field}
                            </span>
                          )}
                        </div>
                      </div>

                      {course.universityId && (
                        <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                          <GraduationCap size={16} className="text-gray-400" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold truncate" style={{ color: NAVY }}>
                              {course.universityId.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {course.universityId.city}, {course.universityId.country}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm">
                        {course.duration && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <Clock size={16} style={{ color: GOLD }} />
                            <span>{course.duration}</span>
                          </div>
                        )}
                        {course.tuitionFee && (
                          <span className="font-bold" style={{ color: NAVY }}>
                            ${course.tuitionFee.toLocaleString()}/yr
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6">
                  <button
                    onClick={() => navigate('/courses')}
                    className="text-sm font-medium hover:underline"
                    style={{ color: NAVY }}
                  >
                    View all recommendations →
                  </button>
                </div>
              </div>
            )}

            {/* Recommended Scholarships */}
            {recommendedScholarships.length > 0 && (
              <div className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: NAVY }}>
                    <Sparkles size={24} style={{ color: GOLD }} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold" style={{ color: NAVY }}>
                      Recommended Scholarships for You
                    </h2>
                    <p className="text-gray-600 text-sm">Funding opportunities matching your profile</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendedScholarships.map((scholarship) => (
                    <div
                      key={scholarship._id}
                      onClick={() => navigate(`/scholarships/${scholarship._id}`)}
                      className="relative bg-white rounded-xl border p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                      style={{ borderLeft: `5px solid ${GOLD}`, borderColor: '#e5e7eb' }}
                    >
                      {/* Match Badge */}
                      <div 
                        className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                        style={{ backgroundColor: NAVY }}
                      >
                        <Star size={12} fill="currentColor" className="text-yellow-400" />
                        <span>{Math.round(scholarship.recommendationScore || 90)}% Match</span>
                      </div>

                      <div className="mb-4 mt-2">
                        <h3 className="text-lg font-bold mb-2 line-clamp-2" style={{ color: NAVY }}>
                          {scholarship.name}
                        </h3>
                        {scholarship.universityId && (
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Building2 size={14} />
                            {scholarship.universityId.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 text-sm pt-3 border-t border-gray-100">
                        {scholarship.amount && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 flex items-center gap-1">
                              <DollarSign size={14} style={{ color: GOLD }} />
                              Amount
                            </span>
                            <span className="font-bold" style={{ color: NAVY }}>
                              ${scholarship.amount.toLocaleString()}
                            </span>
                          </div>
                        )}
                        {scholarship.deadline && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600 flex items-center gap-1">
                              <Clock size={14} style={{ color: GOLD }} />
                              Deadline
                            </span>
                            <span className="font-semibold" style={{ color: NAVY }}>
                              {new Date(scholarship.deadline).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                        {scholarship.courseLevel && (
                          <div className="mt-2">
                            <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                              {scholarship.courseLevel}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6">
                  <button
                    onClick={() => navigate('/scholarships')}
                    className="text-sm font-medium hover:underline"
                    style={{ color: NAVY }}
                  >
                    View all recommendations →
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Sign In CTA (if not authenticated) */}
        {!isAuthenticated && (
          <div className="max-w-7xl mx-auto px-6 py-16 border-t border-gray-200">
            <div className="border-l-4 rounded-r-lg p-8 shadow-md bg-white" style={{ borderLeftColor: GOLD }}>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: NAVY }}>
                    <Sparkles className="text-white" size={32} />
                  </div>
                  <div>
                    <p className="font-bold text-xl mb-1" style={{ color: NAVY }}>
                      Get Personalized Recommendations
                    </p>
                    <p className="text-gray-600">
                      Sign in to receive AI-powered suggestions for universities, courses, and scholarships tailored to your profile
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 rounded-lg text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap text-lg"
                  style={{ backgroundColor: NAVY }}
                >
                  Sign In Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Section */}
        <div className="text-white py-16" style={{ backgroundColor: NAVY }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: GOLD }}>50+</div>
                <div className="text-blue-100">Universities</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: GOLD }}>250+</div>
                <div className="text-blue-100">Programs</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2" style={{ color: GOLD }}>20+</div>
                <div className="text-blue-100">Scholarships</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}