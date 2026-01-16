import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, GitCompare, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, TrendingUp, Award, Users, X, Star, Sparkles, EyeOff, Eye, Building2, MapPin } from 'lucide-react';
import { useSearchUniversities } from '../hooks/useUniversities';
import { useAllRecommendations } from '../hooks/useRecommendations';
import { AuthContext } from '../auth/AuthProvider';
import { useComparison } from '../Components/ComparisonContext';

// --- Color Constants ---
const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function UniversitiesPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated } = useContext(AuthContext);
  const { compareIds, addToCompare, removeFromCompare, isInComparison, count } = useComparison();

  // --- State ---
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    country: searchParams.get('country') || '',
    type: searchParams.get('type') || '',
    minTuition: searchParams.get('minTuition') || '',
    maxTuition: searchParams.get('maxTuition') || '',
    minRanking: searchParams.get('minRanking') || '',
    maxRanking: searchParams.get('maxRanking') || '',
    minAcceptance: searchParams.get('minAcceptance') || '',
    maxAcceptance: searchParams.get('maxAcceptance') || '',
    minInternational: searchParams.get('minInternational') || '',
    maxInternational: searchParams.get('maxInternational') || '',
  });
  const [sort, setSort] = useState(searchParams.get('sort') || 'ranking');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
  const [toast, setToast] = useState(null);

  // --- Recommendation State ---
  
  // 1. Global Visibility
  const [showRecommendations, setShowRecommendations] = useState(() => {
    const saved = localStorage.getItem('showUniversityRecommendations');
    return saved !== null ? saved === 'true' : true;
  });

  // 2. Expansion State (Show 2 vs Show All)
  const [expandRecommendations, setExpandRecommendations] = useState(false);

  // --- Static Data ---
  const countries = [
    { code: 'us', name: 'United States' },
    { code: 'uk', name: 'United Kingdom' },
    { code: 'ca', name: 'Canada' },
    { code: 'au', name: 'Australia' },
    { code: 'jp', name: 'Japan' },
  ];

  // --- Data Fetching ---
  
  // Recommendations
  const { data: recommendationsData, isLoading: recommendationsLoading } = useAllRecommendations();
  const recommendedUniversities = recommendationsData?.data?.universities || [];

  // Logic: Show all if expanded, otherwise show only top 2
  const visibleRecommendations = expandRecommendations
    ? recommendedUniversities
    : recommendedUniversities.slice(0, 2);

  // Build query params
  const queryParams = {
    q: searchQuery,
    country: filters.country,
    type: filters.type,
    minTuition: filters.minTuition,
    maxTuition: filters.maxTuition,
    minRanking: filters.minRanking,
    maxRanking: filters.maxRanking,
    minAcceptance: filters.minAcceptance,
    maxAcceptance: filters.maxAcceptance,
    minInternational: filters.minInternational,
    maxInternational: filters.maxInternational,
    sort,
    page,
    limit: 20
  };

  // Remove empty values
  Object.keys(queryParams).forEach(key => {
    if (!queryParams[key]) delete queryParams[key];
  });

  const { data, isLoading } = useSearchUniversities(queryParams);
  const universities = data?.data || [];
  const meta = data?.meta || { total: 0, page: 1, limit: 20, totalPages: 1 };

  // --- Effects ---
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (sort) params.set('sort', sort);
    if (page > 1) params.set('page', page.toString());
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  }, [searchQuery, filters, sort, page]);

  useEffect(() => {
    localStorage.setItem('showUniversityRecommendations', showRecommendations.toString());
  }, [showRecommendations]);

  // --- Handlers ---
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      country: '', type: '', minTuition: '', maxTuition: '',
      minRanking: '', maxRanking: '', minAcceptance: '', maxAcceptance: '',
      minInternational: '', maxInternational: ''
    });
    setSearchQuery('');
    setPage(1);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (searchQuery) count++;
    if (filters.country) count++;
    if (filters.type) count++;
    if (filters.minTuition || filters.maxTuition) count++;
    if (filters.minRanking || filters.maxRanking) count++;
    if (filters.minAcceptance || filters.maxAcceptance) count++;
    if (filters.minInternational || filters.maxInternational) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  const showToast = (message, duration = 3000) => {
    setToast(message);
    setTimeout(() => setToast(null), duration);
  };

  const handleCompare = (id, e) => {
    e.stopPropagation(); // Prevent card click
    if (isInComparison(id)) {
      removeFromCompare(id);
      showToast('Removed from comparison');
    } else {
      const result = addToCompare(id);
      if (result.success) {
        showToast(`Added to comparison (${count + 1}/4)`);
      } else {
        showToast(result.message);
      }
    }
  };

  const goToCompare = () => {
    if (count < 2) {
      showToast('Select at least 2 universities to compare');
      return;
    }
    navigate(`/compare?ids=${compareIds.join(',')}`);
  };

  // Helper for Badges
  const getBadge = (uni) => {
    if (uni.ranking && uni.ranking <= 50) {
      return { text: `Top ${uni.ranking <= 10 ? '10' : '50'}`, color: 'bg-blue-100 text-blue-700' };
    }
    if (uni.acceptanceRate && uni.acceptanceRate >= 50) {
      return { text: 'High Acceptance', color: 'bg-green-100 text-green-700' };
    }
    if (uni.tuitionMax && uni.tuitionMax <= 10000) {
      return { text: 'Affordable', color: 'bg-purple-100 text-purple-700' };
    }
    return null;
  };

  return (
    // Layout: Flex Column on Mobile, Row on Desktop to prevent overlap
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      
      {/* --- SIDEBAR FILTERS --- */}
      <div 
        className="w-full md:w-80 flex-shrink-0 bg-white border-r p-6 md:min-h-screen"
        style={{ borderColor: GOLD }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold" style={{ color: NAVY }}>Filters</h2>
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} className="text-sm font-medium hover:underline" style={{ color: NAVY }}>
              Clear all
            </button>
          )}
        </div>

        {/* Primary Filters */}
        <div className="space-y-4">
          {/* Country Dropdown */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Country</label>
            <select
              value={filters.country}
              onChange={(e) => handleFilterChange('country', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none"
              style={{ borderColor: '#d1d5db' }}
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Type</label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none"
              style={{ borderColor: '#d1d5db' }}
            >
              <option value="">All Types</option>
              <option value="Public">Public</option>
              <option value="Private">Private</option>
            </select>
          </div>

          {/* Tuition Range */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Max Tuition Fee (USD/year)</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Max"
                value={filters.maxTuition}
                onChange={(e) => handleFilterChange('maxTuition', e.target.value)}
                className="px-3 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: '#d1d5db' }}
              />
            </div>
          </div>

          {/* Ranking Range */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>QS Ranking Range</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Best (1)"
                value={filters.minRanking}
                onChange={(e) => handleFilterChange('minRanking', e.target.value)}
                className="px-3 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: '#d1d5db' }}
              />
              <input
                type="number"
                placeholder="Worst (100)"
                value={filters.maxRanking}
                onChange={(e) => handleFilterChange('maxRanking', e.target.value)}
                className="px-3 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: '#d1d5db' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Lower is better (1 = #1 ranked)</p>
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 text-sm mt-4 w-full font-medium"
          style={{ color: NAVY }}
        >
          <ChevronDown size={16} className={`transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
          Advanced filters
        </button>

        {showAdvanced && (
          <div className="space-y-4 mt-4 pt-4 border-t border-gray-200">
            {/* Acceptance Rate */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Acceptance Rate (%)</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minAcceptance}
                  onChange={(e) => handleFilterChange('minAcceptance', e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                  style={{ borderColor: '#d1d5db' }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxAcceptance}
                  onChange={(e) => handleFilterChange('maxAcceptance', e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                  style={{ borderColor: '#d1d5db' }}
                />
              </div>
            </div>

            {/* International Students */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>International Students (%)</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minInternational}
                  onChange={(e) => handleFilterChange('minInternational', e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                  style={{ borderColor: '#d1d5db' }}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxInternational}
                  onChange={(e) => handleFilterChange('maxInternational', e.target.value)}
                  className="px-3 py-2 border rounded-lg"
                  style={{ borderColor: '#d1d5db' }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Compare Box */}
        {count > 0 && (
          <div className="mt-6 p-4 rounded-lg border bg-white shadow-sm" style={{ borderColor: GOLD }}>
            <h3 className="font-semibold text-sm mb-2" style={{ color: NAVY }}>
              Compare ({count}/4)
            </h3>
            <p className="text-xs mb-3 text-gray-600">
              {count < 2 ? 'Add at least 2 universities' : 'Ready to compare'}
            </p>
            <button
              onClick={goToCompare}
              disabled={count < 2}
              className="w-full text-white py-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium transition-colors"
              style={{ backgroundColor: NAVY }}
            >
              Compare Now
            </button>
          </div>
        )}
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 p-4 md:p-8 min-w-0 overflow-y-auto">
        
        {/* Header & Search */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <div className="flex-1 w-full flex items-center bg-white border rounded-lg px-4 py-3 shadow-sm focus-within:ring-1" style={{ borderColor: '#d1d5db', outlineColor: NAVY }}>
              <Search className="text-gray-400 mr-3" size={20} />
              <input
                type="text"
                placeholder="Search universities, countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && setPage(1)}
                className="flex-1 outline-none text-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              )}
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full md:w-auto px-4 py-3 border rounded-lg bg-white text-sm focus:outline-none"
              style={{ borderColor: GOLD, color: NAVY }}
            >
              <option value="ranking">Best Ranked</option>
              <option value="tuition_asc">Lowest Tuition</option>
              <option value="tuition_desc">Highest Tuition</option>
              <option value="name_asc">Name A-Z</option>
              <option value="name_desc">Name Z-A</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">
                {isLoading ? 'Searching...' : <><span className="font-bold" style={{ color: NAVY }}>{meta.total}</span> universities found</>}
              </p>
              {activeFilterCount > 0 && (
                <p className="text-sm opacity-70" style={{ color: NAVY }}>
                  {activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        {activeFilterCount > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {[
              { key: 'q', label: 'Search', val: searchQuery },
              { key: 'country', label: 'Country', val: filters.country.toUpperCase() },
              { key: 'type', label: 'Type', val: filters.type }
            ].filter(i => i.val).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-3 py-1 bg-white border rounded-full text-sm shadow-sm"
                style={{ color: NAVY, borderColor: GOLD }}
              >
                <span className="opacity-70">{item.label}:</span> {item.val}
                <button 
                  onClick={() => item.key === 'q' ? setSearchQuery('') : handleFilterChange(item.key, '')} 
                  className="ml-1 hover:text-red-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* --- Global "Show Recommendations" Button --- */}
        {isAuthenticated && !showRecommendations && recommendedUniversities.length > 0 && (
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
        {isAuthenticated && showRecommendations && !recommendationsLoading && recommendedUniversities.length > 0 && (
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
              <button
                onClick={() => setShowRecommendations(false)}
                className="flex items-center gap-2 text-sm hover:opacity-100 opacity-60 transition-opacity"
                style={{ color: NAVY }}
              >
                <EyeOff size={14} />
                Hide
              </button>
            </div>

            {/* Grid: 2 if collapsed, All if expanded */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {visibleRecommendations.map((uni) => {
                const badge = getBadge(uni);
                return (
                  <div
                    key={`rec-${uni._id}`}
                    onClick={() => navigate(`/universities/${uni._id}`)}
                    className="relative bg-white border rounded-lg p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                    style={{ borderLeft: `5px solid ${GOLD}`, borderColor: '#e5e7eb' }}
                  >
                    {/* Recommendation Badge */}
                    <div 
                      className="absolute top-0 right-0 z-10 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1 shadow-sm"
                      style={{ backgroundColor: NAVY }}
                    >
                      <Star size={12} fill="currentColor" className="text-yellow-400" />
                      <span>{Math.round(uni.recommendationScore)}% Match</span>
                    </div>

                    {/* Header (No Image) */}
                    <div className="flex items-start gap-3 mb-3 mt-2">
                      <div className="p-2 bg-gray-50 rounded-lg border border-gray-100">
                         <Building2 size={24} style={{ color: NAVY }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mr-8">
                           <h3 className="font-bold text-lg line-clamp-2" style={{ color: NAVY }}>
                              {uni.name}
                           </h3>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                           <MapPin size={12} />
                           {uni.city}, {uni.country}
                        </div>
                        {badge && (
                          <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded border mt-2 ${badge.color === 'bg-blue-100 text-blue-700' ? 'bg-blue-50 text-blue-800 border-blue-100' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                            {badge.text}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="space-y-2 mb-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Tuition / year</span>
                        <span className="font-bold" style={{ color: NAVY }}>
                          ${uni.tuitionMin?.toLocaleString() || 0} – ${uni.tuitionMax?.toLocaleString() || 0}
                        </span>
                      </div>
                      {uni.ranking && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 flex items-center gap-1">
                            <Award size={14} style={{ color: GOLD }} />
                            QS Ranking
                          </span>
                          <span className="font-semibold" style={{ color: NAVY }}>#{uni.ranking}</span>
                        </div>
                      )}
                      {uni.acceptanceRate && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 flex items-center gap-1">
                            <TrendingUp size={14} style={{ color: GOLD }} />
                            Acceptance
                          </span>
                          <span className="font-semibold" style={{ color: NAVY }}>{uni.acceptanceRate}%</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                        <button
                          onClick={(e) => handleCompare(uni._id, e)}
                          className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors flex items-center justify-center gap-2 ${isInComparison(uni._id) ? 'bg-gray-100 text-gray-800' : 'hover:bg-gray-50'}`}
                          style={{ borderColor: '#e5e7eb', color: NAVY }}
                        >
                          <GitCompare size={16} />
                          {isInComparison(uni._id) ? 'Remove' : 'Compare'}
                        </button>
                        <button className="flex-1 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90" style={{ backgroundColor: NAVY }}>
                           View Details
                        </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Show More Button */}
            {recommendedUniversities.length > 2 && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setExpandRecommendations(!expandRecommendations)}
                  className="flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-sm bg-white border hover:bg-gray-50"
                  style={{ color: NAVY, borderColor: GOLD }}
                >
                  {expandRecommendations ? (
                    <>
                      <ChevronUp size={16} /> Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={16} /> Show {recommendedUniversities.length - 2} More
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Divider */}
            <div className="relative mt-8 mb-6">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t" style={{ borderColor: GOLD }}></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-gray-50 text-sm font-medium" style={{ color: NAVY }}>
                  All Universities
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
                  <p className="font-bold text-lg" style={{ color: NAVY }}>Sign in for personalized recommendations</p>
                  <p className="text-sm opacity-70" style={{ color: NAVY }}>Get AI-powered university suggestions based on your profile and preferences</p>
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

        {/* Main Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: GOLD }}></div>
            <p className="text-gray-500">Loading universities...</p>
          </div>
        ) : universities.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 mb-4">No universities found</p>
            <button onClick={clearFilters} className="font-medium hover:underline" style={{ color: NAVY }}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {universities.map((uni) => {
              const badge = getBadge(uni);
              return (
                <div 
                    key={uni._id} 
                    onClick={() => navigate(`/universities/${uni._id}`)}
                    className="bg-white rounded-lg border p-6 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group"
                    style={{ borderColor: '#e5e7eb' }}
                >
                  {/* Header (No Image) */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 group-hover:border-blue-100 transition-colors">
                        <Building2 size={28} className="text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-lg line-clamp-2 transition-colors group-hover:text-blue-800" style={{ color: NAVY }}>
                          {uni.name}
                        </h3>
                        <button
                          onClick={(e) => handleCompare(uni._id, e)}
                          className={`p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0 ${isInComparison(uni._id) ? 'bg-blue-50 text-blue-600' : 'text-gray-400'}`}
                          title={isInComparison(uni._id) ? "Remove from comparison" : "Add to comparison"}
                        >
                          <GitCompare size={18} />
                        </button>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin size={14} />
                        {uni.city}, {uni.country}
                      </div>
                      {badge && (
                        <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded border mt-2 ${badge.color === 'bg-blue-100 text-blue-700' ? 'bg-blue-50 text-blue-800 border-blue-100' : 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                          {badge.text}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Key Info */}
                  <div className="space-y-3 mb-4 pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Tuition / year</span>
                      <span className="font-semibold" style={{ color: NAVY }}>
                        ${uni.tuitionMin?.toLocaleString() || 0} – ${uni.tuitionMax?.toLocaleString() || 0}
                      </span>
                    </div>
                    {uni.ranking && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 flex items-center gap-1">
                          <Award size={15} style={{ color: GOLD }} />
                          QS Ranking
                        </span>
                        <span className="font-semibold" style={{ color: NAVY }}>#{uni.ranking}</span>
                      </div>
                    )}
                    {uni.acceptanceRate && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 flex items-center gap-1">
                          <TrendingUp size={15} style={{ color: GOLD }} />
                          Acceptance
                        </span>
                        <span className="font-semibold" style={{ color: NAVY }}>{uni.acceptanceRate}%</span>
                      </div>
                    )}
                    {uni.internationalStudentsPercentage && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 flex items-center gap-1">
                          <Users size={15} style={{ color: GOLD }} />
                          International
                        </span>
                        <span className="font-semibold" style={{ color: NAVY }}>{uni.internationalStudentsPercentage}%</span>
                      </div>
                    )}
                  </div>

                  {/* Primary CTA */}
                  <button
                    className="w-full text-white py-2.5 rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
                    style={{ backgroundColor: NAVY }}
                  >
                    View Details
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {meta.totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 pb-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
              style={{ borderColor: '#e5e7eb', color: NAVY }}
            >
              <ChevronLeft size={20} />
            </button>
            
            {[...Array(Math.min(5, meta.totalPages))].map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    page === pageNum
                      ? 'text-white'
                      : 'border hover:bg-gray-50'
                  }`}
                  style={page === pageNum 
                    ? { backgroundColor: NAVY } 
                    : { borderColor: '#e5e7eb', color: NAVY }
                  }
                >
                  {pageNum}
                </button>
              );
            })}
            
            {meta.totalPages > 5 && <span className="px-2 text-gray-400">...</span>}
            
            <button
              onClick={() => setPage(p => Math.min(meta.totalPages, p + 1))}
              disabled={page === meta.totalPages}
              className="p-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
              style={{ borderColor: '#e5e7eb', color: NAVY }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div 
          className="fixed bottom-8 left-1/2 transform -translate-x-1/2 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2"
          style={{ backgroundColor: NAVY }}
        >
          <Sparkles size={16} style={{ color: GOLD }} />
          {toast}
        </div>
      )}
    </div>
  );
}