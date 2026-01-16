import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, X, GraduationCap, Clock, DollarSign, BookOpen, Building2, Star, Sparkles, EyeOff, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { useSearchCourses } from "../hooks/useCourses";
import { useAllRecommendations } from "../hooks/useRecommendations";
import { AuthContext } from "../auth/AuthProvider";

// --- Color Constants ---
const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function CoursesPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useContext(AuthContext);

  // --- State Management ---
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [filters, setFilters] = useState({
    country: searchParams.get("country") || "",
    levels: searchParams.get("levels")?.split(",").filter(Boolean) || [],
    fields: searchParams.get("fields")?.split(",").filter(Boolean) || [],
    minTuition: searchParams.get("minTuition") || "",
    maxTuition: searchParams.get("maxTuition") || "",
    duration: searchParams.get("duration") || "",
    type: searchParams.get("type") || "",
  });
  const [sort, setSort] = useState(searchParams.get("sort") || "name_asc");
  
  // --- Recommendation State ---
  
  // 1. Global Visibility (Persisted in LocalStorage)
  const [showRecommendations, setShowRecommendations] = useState(() => {
    const saved = localStorage.getItem('showCourseRecommendations');
    return saved !== null ? saved === 'true' : true;
  });

  // 2. Expansion State (Show 2 vs Show All)
  const [expandRecommendations, setExpandRecommendations] = useState(false);

  // --- Static Data ---
  const countries = [
    { code: "us", name: "United States" },
    { code: "uk", name: "United Kingdom" },
    { code: "ca", name: "Canada" },
    { code: "au", name: "Australia" },
    { code: "jp", name: "Japan" },
  ];

  const levels = [
    { code: "UG", name: "Undergraduate" },
    { code: "PG", name: "Postgraduate" },
    { code: "PhD", name: "PhD/Doctorate" },
  ];

  // Updated Fields to support Backend mapping (IT & Computer Science -> IT)
  const fields = [
    { name: "Engineering", value: "Engineering" },
    { name: "Business", value: "Business" },
    { name: "IT & Computer Science", value: "IT" },
    { name: "Science", value: "Science" },
    { name: "Medicine", value: "Medicine" },
    { name: "Arts", value: "Arts" },
    { name: "Law", value: "Law" },
    { name: "Social Sciences", value: "Social Sciences" },
    { name: "Education", value: "Education" },
  ];

  // --- Data Fetching ---
  
  // Recommendations
  const { data: recommendationsData, isLoading: recommendationsLoading } = useAllRecommendations();
  const allRecommendedCourses = recommendationsData?.data?.courses || [];

  // Logic: Show all if expanded, otherwise show only top 2
  const visibleRecommendations = expandRecommendations
    ? allRecommendedCourses
    : allRecommendedCourses.slice(0, 2);

  // Search Query Builder
  const buildQueryParams = () => {
    const params = {
      q: searchQuery,
      country: filters.country,
      level: filters.levels.join(","),
      field: filters.fields.join(","),
      minTuition: filters.minTuition,
      maxTuition: filters.maxTuition,
      duration: filters.duration,
      type: filters.type,
      sort,
      page: 1,
      limit: 100,
    };

    Object.keys(params).forEach((key) => {
      if (!params[key]) delete params[key];
    });

    return params;
  };

  const queryParams = buildQueryParams();

  const { data, isLoading } = useSearchCourses(queryParams);
  const courses = data?.data || [];
  const meta = data?.meta || {};

  // --- Effects ---
  
  // Sync with URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("q", searchQuery);
    if (filters.country) params.set("country", filters.country);
    if (filters.levels.length) params.set("levels", filters.levels.join(","));
    if (filters.fields.length) params.set("fields", filters.fields.join(","));
    if (filters.minTuition) params.set("minTuition", filters.minTuition);
    if (filters.maxTuition) params.set("maxTuition", filters.maxTuition);
    if (filters.duration) params.set("duration", filters.duration);
    if (filters.type) params.set("type", filters.type);
    if (sort) params.set("sort", sort);
    setSearchParams(params);
  }, [searchQuery, filters, sort, setSearchParams]);

  // Persist recommendation visibility
  useEffect(() => {
    localStorage.setItem('showCourseRecommendations', showRecommendations.toString());
  }, [showRecommendations]);

  // --- Handlers ---
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleCheckboxChange = (key, value) => {
    const current = filters[key] || [];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    handleFilterChange(key, updated);
  };

  const handleReset = () => {
    setFilters({
      country: "",
      levels: [],
      fields: [],
      minTuition: "",
      maxTuition: "",
      duration: "",
      type: "",
    });
    setSearchQuery("");
    setSort("name_asc");
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (searchQuery) count++;
    if (filters.country) count++;
    if (filters.levels.length) count++;
    if (filters.fields.length) count++;
    if (filters.minTuition || filters.maxTuition) count++;
    if (filters.duration) count++;
    if (filters.type) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  // Helper for UI labels
  const getLevelName = (level) => {
    if (level === "UG") return "Undergraduate";
    if (level === "PG") return "Postgraduate";
    return level;
  };

  // Helper to get Field Name from Value (for display tags)
  const getFieldName = (val) => {
    const fieldObj = fields.find(f => f.value === val);
    return fieldObj ? fieldObj.name : val;
  };

  return (
    // Layout: Flex Column on Mobile, Row on Desktop to prevent overlap
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      
      {/* --- SIDEBAR FILTERS --- */}
      <div 
        className="w-full md:w-80 flex-shrink-0 bg-white border-r p-6 md:min-h-screen"
        style={{ borderColor: GOLD }} // Gold border for sidebar
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold" style={{ color: NAVY }}>Filters</h2>
          {activeFilterCount > 0 && (
            <button
              onClick={handleReset}
              className="text-sm font-medium hover:underline"
              style={{ color: NAVY }}
            >
              Clear all
            </button>
          )}
        </div>

        {/* Country Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
            Study Destination
          </label>
          <select
            value={filters.country}
            onChange={(e) => handleFilterChange("country", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: '#d1d5db' }}
          >
            <option value="">All Countries</option>
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        {/* Level Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3" style={{ color: NAVY }}>
            Course Level
          </label>
          <div className="space-y-2">
            {levels.map((level) => (
              <label key={level.code} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.levels.includes(level.code)}
                  onChange={() => handleCheckboxChange("levels", level.code)}
                  className="w-4 h-4 rounded focus:ring-1"
                  style={{ accentColor: NAVY }}
                />
                <span className="ml-2 text-sm text-gray-700">{level.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Field Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3" style={{ color: NAVY }}>
            Field of Study
          </label>
          <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin">
            {fields.map((field) => (
              <label key={field.value} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.fields.includes(field.value)}
                  onChange={() => handleCheckboxChange("fields", field.value)}
                  className="w-4 h-4 rounded focus:ring-1"
                  style={{ accentColor: NAVY }}
                />
                <span className="ml-2 text-sm text-gray-700">{field.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tuition Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
            Tuition Fee (USD/year)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minTuition}
              onChange={(e) => handleFilterChange("minTuition", e.target.value)}
              className="px-3 py-2 border rounded-lg text-sm focus:outline-none"
              style={{ borderColor: '#d1d5db' }}
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxTuition}
              onChange={(e) => handleFilterChange("maxTuition", e.target.value)}
              className="px-3 py-2 border rounded-lg text-sm focus:outline-none"
              style={{ borderColor: '#d1d5db' }}
            />
          </div>
        </div>

        {/* Duration Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
            Duration
          </label>
          <select
            value={filters.duration}
            onChange={(e) => handleFilterChange("duration", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: '#d1d5db' }}
          >
            <option value="">Any Duration</option>
            <option value="1 year">1 Year</option>
            <option value="2 years">2 Years</option>
            <option value="3 years">3 Years</option>
            <option value="4 years">4 Years</option>
          </select>
        </div>

        {/* University Type */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
            University Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: '#d1d5db' }}
          >
            <option value="">All Types</option>
            <option value="Public">Public</option>
            <option value="Private">Private</option>
          </select>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 p-4 md:p-8 min-w-0 overflow-y-auto">
        
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1" style={{ color: NAVY }}>
                Explore Courses
              </h1>
            </div>
          </div>

          <p className="text-gray-600 mb-6">
            Find the perfect program for your academic journey across top universities worldwide.
          </p>

          {/* Search and Sort - Top Middle */}
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <div className="flex-1 w-full flex items-center bg-white border rounded-lg px-4 py-3 shadow-sm focus-within:ring-1" style={{ borderColor: '#d1d5db', outlineColor: NAVY }}>
              <Search className="text-gray-400 mr-3" size={20} />
              <input
                type="text"
                placeholder="Search courses (MBA, Engineering)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              )}
            </div>
            
            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full md:w-auto px-4 py-3 border rounded-lg text-sm focus:outline-none bg-white"
                style={{ borderColor: GOLD, color: NAVY }}
              >
                <option value="name_asc">Name • A to Z</option>
                <option value="name_desc">Name • Z to A</option>
                <option value="tuition_asc">Tuition • Low to High</option>
                <option value="tuition_desc">Tuition • High to Low</option>
                <option value="duration_asc">Duration • Shortest</option>
                <option value="duration_desc">Duration • Longest</option>
            </select>
          </div>
        </div>

        {/* --- Global "Show Recommendations" Button (If currently hidden) --- */}
        {isAuthenticated && !showRecommendations && allRecommendedCourses.length > 0 && (
          <div className="mb-6">
            <button
              onClick={() => setShowRecommendations(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg shadow-sm hover:bg-gray-50 text-sm font-medium transition-colors"
              style={{ color: NAVY, borderColor: GOLD }}
            >
              <Eye size={16} />
              Show Recommendations
            </button>
          </div>
        )}

        {/* --- RECOMMENDATIONS SECTION --- */}
        {isAuthenticated && showRecommendations && !recommendationsLoading && allRecommendedCourses.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md" style={{ backgroundColor: NAVY }}>
                  <Sparkles size={18} style={{ color: GOLD }} />
                </div>
                <div>
                  <h2 className="text-lg font-bold" style={{ color: NAVY }}>
                    Recommended for You
                  </h2>
                </div>
              </div>
              
              {/* Global Hide Button */}
              <button
                onClick={() => setShowRecommendations(false)}
                className="flex items-center gap-2 text-sm transition-opacity"
                style={{ color: NAVY, opacity: 0.6 }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
              >
                <EyeOff size={14} />
                Hide
              </button>
            </div>

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {visibleRecommendations.map((course) => (
                <div
                  key={`rec-${course._id}`}
                  onClick={() => navigate(`/courses/${course._id}`)}
                  className="relative bg-white border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                  style={{ borderLeft: `5px solid ${GOLD}`, borderColor: GOLD }}
                >
                   {/* Recommendation Badge */}
                  <div 
                    className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                    style={{ backgroundColor: NAVY }}
                  >
                    <Star size={12} fill="currentColor" className="text-yellow-400" />
                    <span>{Math.round(course.recommendationScore)}% Match</span>
                  </div>

                  {/* Course Header */}
                  <div className="flex items-start justify-between mb-3 mt-2">
                    <div className="flex-1 mr-4">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2" style={{ color: NAVY }}>
                        {course.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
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
                  </div>

                  {/* University Info */}
                  {course.universityId && (
                    <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="p-1.5 bg-white rounded shadow-sm">
                          <Building2 size={16} className="text-gray-400" />
                      </div>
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

                  {/* Course Details Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    {course.duration && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock size={16} style={{ color: GOLD }} />
                        <span>{course.duration}</span>
                      </div>
                    )}
                    {course.tuitionFee && (
                      <div className="text-right">
                        <span className="text-lg font-bold" style={{ color: NAVY }}>${course.tuitionFee.toLocaleString()}</span>
                        <span className="text-xs text-gray-400">/yr</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

             {/* "Show More / Show Less" Button */}
             {allRecommendedCourses.length > 2 && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setExpandRecommendations(!expandRecommendations)}
                  className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-sm bg-white border"
                  style={{ color: NAVY, borderColor: GOLD }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = NAVY;
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = NAVY;
                  }}
                >
                  {expandRecommendations ? (
                    <>
                      <ChevronUp size={16} /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={16} /> Show {allRecommendedCourses.length - 2} More
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Divider between Recs and Search Results */}
            <div className="relative mt-8 mb-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t" style={{ borderColor: GOLD }}></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-gray-50 text-sm font-medium" style={{ color: NAVY }}>
                  All Courses
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Auth Banner */}
        {!isAuthenticated && (
          <div className="border-l-4 rounded-r-lg p-6 mb-8 shadow-sm bg-white" style={{ borderLeftColor: GOLD }}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg" style={{ backgroundColor: NAVY }}>
                  <Sparkles className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg" style={{ color: NAVY }}>Sign in for personalized course recommendations</p>
                  <p className="text-sm opacity-70" style={{ color: NAVY }}>Get AI-powered course suggestions matching your degree level and field of study</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 rounded-lg text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                style={{ backgroundColor: NAVY }}
              >
                Sign In
              </button>
            </div>
          </div>
        )}

        {/* Results Count & Filters Tag */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            {isLoading ? (
              <p className="text-gray-600">Searching...</p>
            ) : (
              <p className="text-gray-600">
                <span className="font-semibold" style={{ color: NAVY }}>
                  {meta.total || 0}
                </span>{" "}
                course{meta.total !== 1 ? "s" : ""} found
              </p>
            )}
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={handleReset}
              className="text-sm font-medium hover:underline"
              style={{ color: NAVY }}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Active Filters Display */}
        {activeFilterCount > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {[
               { key: 'q', label: 'Search', val: searchQuery },
               { key: 'country', label: 'Country', val: filters.country.toUpperCase() },
               ...filters.levels.map(l => ({ key: 'levels', label: 'Level', val: l })),
               // Use helper to display "IT & Computer Science" even if state is "IT"
               ...filters.fields.map(f => ({ key: 'fields', label: 'Field', val: getFieldName(f), original: f })),
               filters.duration ? { key: 'duration', label: 'Duration', val: filters.duration } : null,
               filters.type ? { key: 'type', label: 'Type', val: filters.type } : null
            ].filter(item => item && item.val).map((item, idx) => (
              <span 
                key={`${item.key}-${idx}`} 
                className="inline-flex items-center gap-1 px-3 py-1 bg-white border rounded-full text-sm shadow-sm"
                style={{ color: NAVY, borderColor: GOLD }}
              >
                <span className="opacity-70">{item.label}:</span> {item.val}
                <button 
                    onClick={() => {
                        if (item.key === 'q') setSearchQuery("");
                        else if (item.key === 'country' || item.key === 'duration' || item.key === 'type') handleFilterChange(item.key, "");
                        else if (item.key === 'fields') handleFilterChange(item.key, filters.fields.filter(x => x !== item.original));
                        else handleFilterChange(item.key, filters[item.key].filter(x => x !== item.val));
                    }} 
                    className="ml-1 hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Courses Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: GOLD }}></div>
            <p className="text-gray-500">Loading courses...</p>
          </div>
        ) : courses.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <GraduationCap size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold mb-2" style={{ color: NAVY }}>
              No courses found
            </h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your filters or search criteria
            </p>
            <button
              onClick={handleReset}
              className="font-medium hover:underline"
              style={{ color: NAVY }}
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                onClick={() => navigate(`/courses/${course._id}`)}
                className="bg-white border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group"
                style={{ borderColor: '#e5e7eb' }}
              >
                {/* Course Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 mr-4">
                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-blue-800 transition-colors" style={{ color: NAVY }}>
                      {course.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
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
                  {course.tuitionFee && (
                    <div className="text-right flex-shrink-0">
                      <div className="text-xl font-bold" style={{ color: NAVY }}>
                        ${course.tuitionFee.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">per year</div>
                    </div>
                  )}
                </div>

                {/* University Info */}
                {course.universityId && (
                  <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="p-1.5 bg-white rounded shadow-sm">
                        <Building2 size={16} className="text-gray-400" />
                    </div>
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

                {/* Course Details Footer */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                  {course.duration && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} style={{ color: GOLD }} />
                      <span>{course.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-end gap-1 text-xs text-gray-400">
                     <BookOpen size={14} />
                     <span>View Details</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}