// 🆕 CREATE THIS FILE
// Location: src/components/FloatingComparePanel.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GitCompare, X, ChevronUp, ChevronDown, Trash2 } from 'lucide-react';
import { useComparison } from '../Components/ComparisonContext';
import { useUniversitiesByIds } from '../hooks/useUniversitiesByIds';

export default function FloatingComparePanel() {
  const navigate = useNavigate();
  const { compareIds, removeFromCompare, clearComparison, count, maxCount } = useComparison();
  const [isExpanded, setIsExpanded] = useState(false);
  const { data: universities = [] } = useUniversitiesByIds(compareIds);

  // Don't render if no universities in comparison
  if (count === 0) return null;

  const handleViewComparison = () => {
    navigate(`/compare?ids=${compareIds.join(',')}`);
  };

  const handleClearAll = () => {
    if (window.confirm('Remove all universities from comparison?')) {
      clearComparison();
      setIsExpanded(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80">
      {/* Collapsed View */}
      {!isExpanded && (
        <div className="bg-white rounded-lg shadow-2xl border-2 overflow-hidden" style={{borderColor: '#d4af37'}}>
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="text-white rounded-full w-10 h-10 flex items-center justify-center font-bold" style={{backgroundColor: '#1a3a52'}}>
                {count}
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">
                  {count} {count === 1 ? 'University' : 'Universities'}
                </div>
                <div className="text-xs text-gray-500">
                  {count}/{maxCount} selected
                </div>
              </div>
            </div>
            <ChevronUp className="text-gray-400" size={20} />
          </button>
        </div>
      )}

      {/* Expanded View */}
      {isExpanded && (
        <div className="bg-white rounded-lg shadow-2xl border-2 overflow-hidden" style={{borderColor: '#d4af37'}}>
          {/* Header */}
          <div className="text-white p-4" style={{background: 'linear-gradient(to right, #1a3a52, #2a4a62)'}}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <GitCompare size={20} />
                <span className="font-semibold">Compare Universities</span>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="hover:bg-white/20 rounded p-1 transition-colors"
              >
                <ChevronDown size={20} />
              </button>
            </div>
            <div className="text-blue-100 text-sm">
              {count}/{maxCount} universities selected
            </div>
            {/* Progress Bar */}
            <div className="mt-2 rounded-full h-2 overflow-hidden" style={{backgroundColor: 'rgba(255, 255, 255, 0.2)'}}>
              <div 
                className="h-full transition-all duration-300"
                style={{ 
                  width: `${(count / maxCount) * 100}%`,
                  backgroundColor: '#d4af37'
                }}
              />
            </div>
          </div>

          {/* Universities List */}
          <div className="max-h-64 overflow-y-auto">
            {universities.map((uni) => (
              <div
                key={uni._id}
                className="p-3 border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 text-sm truncate">
                      {uni.name}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {uni.city}, {uni.country}
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCompare(uni._id)}
                    className="text-red-500 hover:bg-red-50 rounded p-1 transition-colors flex-shrink-0"
                    title="Remove"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="p-3 bg-gray-50 border-t border-gray-200 space-y-2">
            <button
              onClick={handleViewComparison}
              disabled={count < 2}
              className="w-full text-white py-3 rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              style={count >= 2 ? {backgroundColor: '#1a3a52'} : {}}
              onMouseEnter={(e) => {
                if (count >= 2) {
                  e.target.style.backgroundColor = '#2a4a62';
                  e.target.style.transform = 'translateY(-1px)';
                  e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (count >= 2) {
                  e.target.style.backgroundColor = '#1a3a52';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }
              }}
            >
              <GitCompare size={18} />
              {count < 2 ? 'Add 1 more to compare' : 'Compare Now'}
            </button>
            <button
              onClick={handleClearAll}
              className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}