import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, X, Sparkles, ChevronDown, ChevronUp, Eye, EyeOff } from "lucide-react";
import { useSearchScholarships } from "../hooks/useScholarships";
import { useAllRecommendations } from "../hooks/useRecommendations";
import { AuthContext } from "../auth/AuthProvider";
import ScholarshipsCard from "../components/ScholarshipsCard.jsx";
import ScholarshipFilters from "../components/ScholarshipsFilters.jsx";

// --- Color Constants ---
const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function ScholarshipsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  // --- Filter State ---
  const [filters, setFilters] = useState({
    q: searchParams.get("q") || "",
    country: searchParams.get("country") || "",
    courseLevel: searchParams.get("courseLevel") || "",
    courseField: searchParams.get("courseField") || "",
    minAmount: searchParams.get("minAmount") || "",
    maxAmount: searchParams.get("maxAmount") || "",
    deadlineDate: searchParams.get("deadlineDate") || "",
  });

  const [sort, setSort] = useState(searchParams.get("sort") || "deadline_asc");

  // --- Recommendation State ---
  
  // 1. Global Visibility (Persisted in LocalStorage) - User wants to see recs section at all?
  const [showRecommendations, setShowRecommendations] = useState(() => {
    const saved = localStorage.getItem('showScholarshipRecommendations');
    return saved !== null ? saved === 'true' : true;
  });

  // 2. Expansion State - User wants to see 2 recs or ALL recs?
  const [expandRecommendations, setExpandRecommendations] = useState(false);

  // Fetch Recommendations
  const { data: recommendationsData, isLoading: recommendationsLoading } = useAllRecommendations();
  const allRecommendedScholarships = recommendationsData?.data?.scholarships || [];

  // Logic: Show all if expanded, otherwise show only top 2
  const visibleRecommendations = expandRecommendations
    ? allRecommendedScholarships
    : allRecommendedScholarships.slice(0, 2);

  // --- API Query Builder ---
  const buildQueryParams = () => {
    const params = {
      q: filters.q,
      country: filters.country,
      courseLevel: filters.courseLevel,
      courseField: filters.courseField,
      minAmount: filters.minAmount,
      maxAmount: filters.maxAmount,
      // Only send toDate (deadline must be <= selected date)
      toDate: filters.deadlineDate,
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

  // Fetch Search Results
  const { data, isLoading, refetch } = useSearchScholarships(queryParams);
  const scholarships = data?.data || [];
  const meta = data?.meta || {};

  // --- Effects ---

  // Sync filters to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.country) params.set("country", filters.country);
    if (filters.courseLevel) params.set("courseLevel", filters.courseLevel);
    if (filters.courseField) params.set("courseField", filters.courseField);
    if (filters.minAmount) params.set("minAmount", filters.minAmount);
    if (filters.maxAmount) params.set("maxAmount", filters.maxAmount);
    if (filters.deadlineDate) params.set("deadlineDate", filters.deadlineDate);
    if (sort) params.set("sort", sort);
    setSearchParams(params);
  }, [filters, sort, setSearchParams]);

  // Persist Global Visibility Preference
  useEffect(() => {
    localStorage.setItem('showScholarshipRecommendations', showRecommendations.toString());
  }, [showRecommendations]);

  // --- Handlers ---
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({
      q: "",
      country: "",
      courseLevel: "",
      courseField: "",
      minAmount: "",
      maxAmount: "",
      deadlineDate: "",
    });
    setSort("deadline_asc");
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.q) count++;
    if (filters.country) count++;
    if (filters.courseLevel) count++;
    if (filters.courseField) count++;
    if (filters.minAmount || filters.maxAmount) count++;
    if (filters.deadlineDate) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  return (
    // Layout: Flex Column on Mobile, Row on Desktop to prevent overlap
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      
      {/* Sidebar Wrapper */}
      <div className="w-full md:w-80 flex-shrink-0 bg-white md:min-h-screen border-r border-gray-200">
        <ScholarshipFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 md:p-8 min-w-0 overflow-y-auto">
        
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1" style={{ color: NAVY }}>
                Scholarships for International Students
              </h1>
            </div>
          </div>
          <p className="text-gray-600 mb-6">
            Browse curated funding opportunities based on your destination, level of study, field, and financial needs.
          </p>

           {/* Search and Sort - Top Middle */}
           <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <div className="flex-1 w-full flex items-center bg-white border rounded-lg px-4 py-3 shadow-sm focus-within:ring-1" style={{ borderColor: '#d1d5db', outlineColor: NAVY }}>
              <Search className="text-gray-400 mr-3" size={20} />
              <input
                type="text"
                placeholder="Search scholarships..."
                value={filters.q}
                onChange={(e) => handleFilterChange("q", e.target.value)}
                className="flex-1 outline-none text-sm"
              />
              {filters.q && (
                <button onClick={() => handleFilterChange("q", "")} className="text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              )}
            </div>
            
            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full md:w-auto px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="deadline_asc">Deadline • Soonest first</option>
                <option value="deadline_desc">Deadline • Latest first</option>
                <option value="amount_desc">Amount • High to Low</option>
                <option value="amount_asc">Amount • Low to High</option>
                <option value="name_asc">Name • A to Z</option>
                <option value="name_desc">Name • Z to A</option>
            </select>
          </div>
        </div>

        {/* --- Global "Show Recommendations" Button (If currently hidden) --- */}
        {isAuthenticated && !showRecommendations && allRecommendedScholarships.length > 0 && (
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
        {isAuthenticated && showRecommendations && !recommendationsLoading && allRecommendedScholarships.length > 0 && (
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
                className="flex items-center gap-2 text-sm hover:underline"
                style={{ color: "gray" }}
              >
                <EyeOff size={14} />
                Hide
              </button>
            </div>

            {/* List of Recommendations (2 or All) */}
            <div className="space-y-4">
              {visibleRecommendations.map((scholarship) => (
                <div 
                  key={`rec-${scholarship._id}`} 
                  className="relative rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg"
                  style={{ borderLeft: `5px solid ${GOLD}` }}
                >
                  {/* Badge */}
                  <div 
                    className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                    style={{ backgroundColor: NAVY }}
                  >
                    <Sparkles size={12} style={{ color: GOLD }} />
                    <span>{Math.round(scholarship.recommendationScore || 90)}% Match</span>
                  </div>

                  <ScholarshipsCard
                    scholarship={scholarship}
                    universityName={scholarship.universityId?.name}
                  />
                </div>
              ))}
            </div>

            {/* "Show More / Show Less" Button */}
            {allRecommendedScholarships.length > 2 && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={() => setExpandRecommendations(!expandRecommendations)}
                  className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-colors shadow-sm bg-white border hover:bg-gray-50"
                  style={{ color: NAVY, borderColor: GOLD }}
                >
                  {expandRecommendations ? (
                    <>
                      <ChevronUp size={16} /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={16} /> Show {allRecommendedScholarships.length - 2} More
                    </>
                  )}
                </button>
              </div>
            )}
            
            {/* Divider between Recs and Search Results */}
            <div className="relative mt-8 mb-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-gray-50 text-sm text-gray-500 font-medium">All Scholarships</span>
              </div>
            </div>
          </div>
        )}

        {/* --- AUTH BANNER (If not logged in) --- */}
        {!isAuthenticated && (
          <div 
            className="border-l-4 rounded-r-lg p-6 mb-8 shadow-sm bg-white"
            style={{ borderLeftColor: GOLD }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg" style={{ backgroundColor: NAVY }}>
                  <Sparkles className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg" style={{ color: NAVY }}>Sign in for personalized recommendations</p>
                  <p className="text-sm text-gray-600">Get AI-powered funding opportunities matching your profile.</p>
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

        {/* --- SEARCH RESULTS HEADER (Count & Active Filters) --- */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            {isLoading ? (
              <p className="text-gray-600">Searching...</p>
            ) : (
              <p className="text-gray-600">
                <span className="font-semibold" style={{ color: NAVY }}>
                  {meta.total || 0}
                </span>{" "}
                scholarship{meta.total !== 1 ? "s" : ""} found
                {meta.totalPages > 1 && (
                  <span className="text-gray-500">
                    {" "}
                    • Page {meta.page} of {meta.totalPages}
                  </span>
                )}
              </p>
            )}
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={handleReset}
              className="text-sm hover:underline font-medium"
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
              filters.q && { key: 'q', label: 'Search', val: filters.q },
              filters.country && { key: 'country', label: 'Country', val: filters.country?.toUpperCase() },
              filters.courseLevel && { key: 'courseLevel', label: 'Level', val: filters.courseLevel },
              filters.courseField && { key: 'courseField', label: 'Field', val: filters.courseField },
              (filters.minAmount || filters.maxAmount) && { key: 'amount', label: 'Amount', val: `$${filters.minAmount || "0"} - $${filters.maxAmount || "∞"}` },
              filters.deadlineDate && { key: 'deadlineDate', label: 'Deadline Before', val: new Date(filters.deadlineDate).toLocaleDateString() }
            ].filter(Boolean).map((item, idx) => (
              <span
                key={`${item.key}-${idx}`}
                className="inline-flex items-center gap-1 px-3 py-1 bg-white border border-gray-200 rounded-full text-sm shadow-sm"
                style={{ color: NAVY }}
              >
                <span className="opacity-70">{item.label}:</span> {item.val}
                <button
                  onClick={() => {
                    if (item.key === 'amount') {
                      handleFilterChange("minAmount", "");
                      handleFilterChange("maxAmount", "");
                    } else {
                      handleFilterChange(item.key, "");
                    }
                  }}
                  className="ml-1 hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* --- MAIN LIST --- */}
        {isLoading ? (
          <div className="text-center py-16">
            <div 
              className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4"
              style={{ borderColor: GOLD }}
            ></div>
            <p className="text-gray-500">Loading scholarships...</p>
          </div>
        ) : scholarships.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <div className="max-w-md mx-auto">
              <div className="mb-4 flex justify-center">
                 <Sparkles size={48} style={{ color: GOLD, opacity: 0.5 }} />
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: NAVY }}>
                No scholarships found
              </h3>
              <p className="text-gray-500 mb-4">
                Try adjusting your filters or search criteria to find more results.
              </p>
              <button
                onClick={handleReset}
                className="font-medium hover:underline"
                style={{ color: NAVY }}
              >
                Reset all filters
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {scholarships.map((scholarship) => (
              <ScholarshipsCard
                key={scholarship._id}
                scholarship={scholarship}
                universityName={scholarship.universityId?.name}
              />
            ))}
          </div>
        )}

        {/* --- PAGINATION --- */}
        {meta.totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => console.log("Change to page:", pageNum)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    pageNum === meta.page
                      ? "text-white shadow-md"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                  }`}
                  style={pageNum === meta.page ? { backgroundColor: NAVY } : {}}
                >
                  {pageNum}
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}