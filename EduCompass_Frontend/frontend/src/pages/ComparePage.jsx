import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { X, Plus, FileDown, TrendingUp, Award, DollarSign, MapPin, GraduationCap } from "lucide-react";
import { useUniversitiesByIds } from "../hooks/useUniversitiesByIds.js";
import { useComparison } from "../Components/ComparisonContext";
import placeholderImage from '../assets/placeholderuni.jpg';

export default function ComparePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { compareIds, removeFromCompare, clearComparison } = useComparison();

  // Get IDs from either URL params or localStorage (via context)
  const urlIds = searchParams.get("ids")?.split(",").filter(Boolean) || [];
  const activeIds = urlIds.length > 0 ? urlIds : compareIds;

  // Sync URL with localStorage on mount and when compareIds change
  useEffect(() => {
    if (urlIds.length === 0 && compareIds.length > 0) {
      // If no URL params but we have localStorage data, update URL
      setSearchParams({ ids: compareIds.join(",") });
    } else if (urlIds.length > 0 && urlIds.join(",") !== compareIds.join(",")) {
      // If URL params exist but differ from localStorage, sync them
      // This handles the case where user navigates with URL params
      const idsToSync = urlIds.filter(id => id); // Remove empty strings
      if (idsToSync.length > 0) {
        // Optionally sync URL params back to localStorage
        // For now, we'll use URL as source of truth when present
      }
    }
  }, [compareIds, urlIds, setSearchParams]);

  const {
    data: universities = [],
    isLoading,
    isError,
  } = useUniversitiesByIds(activeIds);

  const removeUniversity = (id) => {
    removeFromCompare(id);
    const filtered = activeIds.filter((uid) => uid !== id);
    if (filtered.length === 0) {
      navigate("/universities");
    } else {
      setSearchParams({ ids: filtered.join(",") });
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Remove all universities from comparison?')) {
      clearComparison();
      navigate("/universities");
    }
  };

  const addUniversity = () => navigate("/universities");

  const exportPDF = () => window.print();

  // Helper function to get best/worst value styling
  const getBestWorstStyle = (values, currentValue, lowerIsBetter = true) => {
    const validValues = values.filter(v => v != null && v !== 'N/A');
    if (validValues.length === 0) return '';
    
    const best = lowerIsBetter 
      ? Math.min(...validValues)
      : Math.max(...validValues);
    const worst = lowerIsBetter
      ? Math.max(...validValues)
      : Math.min(...validValues);
    
    if (currentValue === best) return 'bg-yellow-50 border-l-4 font-semibold text-gray-900 border-[#d4af37]';
    if (currentValue === worst && best !== worst) return 'bg-red-50 text-red-900';
    return '';
  };

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin h-12 w-12 border-b-2 rounded-full mx-auto mb-4" style={{borderColor: '#1a3a52'}} />
          <p className="text-gray-600">Loading comparison...</p>
        </div>
      </div>
    );
  }

  // Error State or No Universities
  if (isError || universities.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4" style={{backgroundColor: '#1a3a52'}}>
            <GraduationCap size={40} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-gray-900">
            No Universities to Compare
          </h2>
          <p className="text-gray-600 mb-6">
            Start adding universities to your comparison list to see them side-by-side
          </p>
          <button
            onClick={() => navigate("/universities")}
            className="text-white px-6 py-3 rounded-lg transition-all font-medium hover:shadow-lg"
            style={{backgroundColor: '#1a3a52'}}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#2a4a62'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#1a3a52'}
          >
            Browse Universities
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{color: '#1a3a52'}}>
              Compare Universities
            </h1>
            <p className="text-gray-600">
              Side-by-side comparison of {universities.length} {universities.length === 1 ? 'university' : 'universities'}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 border border-red-300 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <X size={18} />
              Clear All
            </button>
            {/* <button
              onClick={exportPDF}
              className="flex items-center gap-2 border px-4 py-2 rounded-lg transition-all"
              style={{borderColor: '#1a3a52', color: '#1a3a52'}}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#1a3a52';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#1a3a52';
              }}
            >
              <FileDown size={18} />
              Export PDF
            </button> */}
          </div>
        </div>

        {/* University Cards (Visual Headers) */}
        <div
          className="grid gap-4 mb-8"
          style={{
            gridTemplateColumns: `repeat(${Math.min(
              universities.length + 1,
              4
            )}, 1fr)`,
          }}
        >
          {universities.map((uni) => (
            <div
              key={uni._id}
              className="bg-white rounded-lg border-2 border-gray-200 p-4 transition-all hover:shadow-md"
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#d4af37'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
            >
              <div className="flex justify-between items-start mb-3">
                <img 
                  src={placeholderImage} 
                  alt={uni.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <button 
                  onClick={() => removeUniversity(uni._id)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                  title="Remove"
                >
                  <X size={18} className="text-gray-400 hover:text-red-500" />
                </button>
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-1 line-clamp-2">
                {uni.name}
              </h3>
              <p className="text-xs text-gray-500">
                {uni.city}, {uni.country}
              </p>
              {/* Quick Badge */}
              {uni.ranking && uni.ranking <= 50 && (
                <span 
                  className="inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full text-white"
                  style={{backgroundColor: '#d4af37'}}
                >
                  Top {uni.ranking <= 10 ? '10' : '50'}
                </span>
              )}
            </div>
          ))}

          {/* Add University Button */}
          {universities.length < 4 && (
            <button
              onClick={addUniversity}
              className="border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center min-h-[140px] transition-all group"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#d4af37';
                e.currentTarget.style.backgroundColor = '#fffef7';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Plus size={24} className="text-gray-400 group-hover:text-gray-700 mb-2" />
              <span className="text-sm text-gray-600 group-hover:text-gray-900 font-medium">
                Add University
              </span>
            </button>
          )}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <tbody>
              {/* Tuition */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 w-1/4 sticky left-0">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">Tuition per year</div>
                      <div className="text-xs text-gray-500 font-normal">For international students</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => {
                  const tuitionAvg = (uni.tuitionMin + uni.tuitionMax) / 2;
                  const allTuitions = universities.map(u => (u.tuitionMin + u.tuitionMax) / 2);
                  return (
                    <td 
                      key={uni._id} 
                      className={`p-4 text-sm ${getBestWorstStyle(allTuitions, tuitionAvg, true)}`}
                    >
                      <div className="font-semibold text-base">
                        ${uni.tuitionMin?.toLocaleString() || 0} – ${uni.tuitionMax?.toLocaleString() || 0}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Avg: ${tuitionAvg.toLocaleString()}
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Global Ranking */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="flex items-center gap-2">
                    <Award size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">QS World Ranking</div>
                      <div className="text-xs text-gray-500 font-normal">Lower is better</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => {
                  const allRankings = universities.map(u => u.ranking).filter(Boolean);
                  return (
                    <td 
                      key={uni._id} 
                      className={`p-4 ${getBestWorstStyle(allRankings, uni.ranking, true)}`}
                    >
                      {uni.ranking ? (
                        <div>
                          <div className="font-bold text-2xl text-gray-900">
                            #{uni.ranking}
                          </div>
                          {uni.ranking <= 10 && (
                            <span className="inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full text-white" style={{backgroundColor: '#d4af37'}}>
                              Elite
                            </span>
                          )}
                          {uni.ranking > 10 && uni.ranking <= 50 && (
                            <span className="inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full text-white" style={{backgroundColor: '#1a3a52'}}>
                              Top 50
                            </span>
                          )}
                          {uni.ranking > 50 && uni.ranking <= 100 && (
                            <span className="inline-block mt-2 text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">
                              Top 100
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400">Not ranked</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Acceptance Rate */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">Acceptance Rate</div>
                      <div className="text-xs text-gray-500 font-normal">Higher is easier to get in</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => {
                  const allRates = universities.map(u => u.acceptanceRate).filter(Boolean);
                  return (
                    <td 
                      key={uni._id} 
                      className={`p-4 ${getBestWorstStyle(allRates, uni.acceptanceRate, false)}`}
                    >
                      {uni.acceptanceRate ? (
                        <div>
                          <div className="font-semibold text-xl text-gray-900">
                            {uni.acceptanceRate}%
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {uni.acceptanceRate >= 50 ? 'Moderate' : uni.acceptanceRate >= 30 ? 'Competitive' : 'Highly Selective'}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Location */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">Location</div>
                      <div className="text-xs text-gray-500 font-normal">City, country, region</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => (
                  <td key={uni._id} className="p-4 text-sm">
                    <div className="font-medium text-gray-900">{uni.city}</div>
                    <div className="text-gray-600">{uni.country}</div>
                    {uni.region && (
                      <div className="text-xs text-gray-500 mt-1">{uni.region}</div>
                    )}
                  </td>
                ))}
              </tr>

              {/* International Students */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">International Students</div>
                      <div className="text-xs text-gray-500 font-normal">Diversity indicator</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => {
                  const allPercentages = universities.map(u => u.internationalStudentsPercentage).filter(Boolean);
                  return (
                    <td 
                      key={uni._id} 
                      className={`p-4 ${getBestWorstStyle(allPercentages, uni.internationalStudentsPercentage, false)}`}
                    >
                      {uni.internationalStudentsPercentage ? (
                        <div>
                          <div className="font-semibold text-xl text-gray-900">
                            {uni.internationalStudentsPercentage}%
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {uni.internationalStudentsPercentage >= 20 ? 'Very diverse' : uni.internationalStudentsPercentage >= 10 ? 'Diverse' : 'Limited diversity'}
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Living Cost */}
              <tr className="border-b border-gray-200">
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} style={{color: '#1a3a52'}} />
                    <div>
                      <div className="font-semibold">Living Cost</div>
                      <div className="text-xs text-gray-500 font-normal">Estimated monthly expenses</div>
                    </div>
                  </div>
                </td>
                {universities.map((uni) => {
                  const livingAvg = uni.livingCostMin && uni.livingCostMax 
                    ? (uni.livingCostMin + uni.livingCostMax) / 2 
                    : null;
                  const allLivingCosts = universities
                    .map(u => u.livingCostMin && u.livingCostMax ? (u.livingCostMin + u.livingCostMax) / 2 : null)
                    .filter(Boolean);
                  return (
                    <td 
                      key={uni._id} 
                      className={`p-4 text-sm ${livingAvg ? getBestWorstStyle(allLivingCosts, livingAvg, true) : ''}`}
                    >
                      {uni.livingCostMin && uni.livingCostMax ? (
                        <div>
                          <div className="font-semibold">
                            ${uni.livingCostMin?.toLocaleString()} – ${uni.livingCostMax?.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            per month
                          </div>
                        </div>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Institution Type */}
              <tr>
                <td className="p-4 bg-gray-50 font-medium text-gray-900 sticky left-0">
                  <div className="font-semibold">Institution Type</div>
                  <div className="text-xs text-gray-500">Public or Private</div>
                </td>
                {universities.map((uni) => (
                  <td key={uni._id} className="p-4 text-sm">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-sm font-medium text-white"
                      style={{backgroundColor: uni.type === 'Public' ? '#1a3a52' : '#d4af37'}}
                    >
                      {uni.type || 'N/A'}
                    </span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center gap-6 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-50 border-l-4" style={{borderColor: '#d4af37'}}></div>
            <span>Best value</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-50"></div>
            <span>Needs attention</span>
          </div>
          <div className="flex-1"></div>
          <p className="text-xs text-gray-500">
            💡 Gold highlighting indicates the best value in each category
          </p>
        </div>
      </div>
    </div>
  );
}