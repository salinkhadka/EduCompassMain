import React from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, DollarSign, Building2, GraduationCap } from "lucide-react";

// Color Constants
const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function ScholarshipsCard({ scholarship, universityName }) {
  const navigate = useNavigate();

  // Check if this is a course-specific scholarship
  const isCourseSpecific = scholarship.courseIds && scholarship.courseIds.length > 0;

  return (
    <div
      onClick={() => navigate(`/scholarships/${scholarship._id}`)}
      className="bg-white border rounded-lg p-6 transition-all cursor-pointer hover:shadow-lg"
      style={{ borderColor: GOLD }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = NAVY;
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = GOLD;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 
            className="text-xl font-semibold mb-2"
            style={{ color: NAVY }}
          >
            {scholarship.name}
          </h3>
          
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {/* Provider Badge */}
            {scholarship.provider && (
              <span 
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ 
                  backgroundColor: `${NAVY}15`,
                  color: NAVY
                }}
              >
                {scholarship.provider}
              </span>
            )}
            
            {/* Course-Specific Badge */}
            {isCourseSpecific && (
              <span 
                className="px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                style={{ 
                  backgroundColor: `${GOLD}25`,
                  color: NAVY
                }}
              >
                <GraduationCap size={14} />
                Course-Specific
              </span>
            )}
            
            {/* General Scholarship Badge */}
            {!isCourseSpecific && (
              <span 
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ 
                  backgroundColor: '#22c55e15',
                  color: '#16a34a'
                }}
              >
                General Scholarship
              </span>
            )}
          </div>
        </div>

        {/* Amount Display */}
        {scholarship.amount && (
          <div className="text-right ml-4">
            <div 
              className="text-2xl font-bold"
              style={{ color: NAVY }}
            >
              {scholarship.amount}
            </div>
          </div>
        )}
      </div>

      {/* Overview */}
      {scholarship.overview && (
        <p 
          className="text-sm mb-4 line-clamp-2"
          style={{ color: NAVY, opacity: 0.7 }}
        >
          {scholarship.overview}
        </p>
      )}

      {/* Course-Specific Info */}
      {isCourseSpecific && (
        <div 
          className="mb-4 p-3 border rounded-lg"
          style={{ 
            backgroundColor: `${GOLD}10`,
            borderColor: GOLD
          }}
        >
          <div 
            className="text-xs font-semibold mb-1 flex items-center gap-1"
            style={{ color: NAVY }}
          >
            <GraduationCap size={14} />
            Applicable for {scholarship.courseIds.length} specific course{scholarship.courseIds.length !== 1 ? 's' : ''}
          </div>
          <div className="flex flex-wrap gap-1 mt-1">
            {scholarship.courseIds.slice(0, 2).map((course, index) => (
              <span 
                key={index} 
                className="text-xs"
                style={{ color: NAVY, opacity: 0.8 }}
              >
                {course.name || 'Course'}
                {index < Math.min(scholarship.courseIds.length - 1, 1) && ','}
              </span>
            ))}
            {scholarship.courseIds.length > 2 && (
              <span 
                className="text-xs"
                style={{ color: NAVY, opacity: 0.8 }}
              >
                +{scholarship.courseIds.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Metadata Grid */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        {/* Deadline */}
        {scholarship.deadline && (
          <div 
            className="flex items-center gap-2"
            style={{ color: NAVY, opacity: 0.7 }}
          >
            <Calendar size={16} style={{ color: GOLD }} />
            <span>Deadline: {scholarship.deadline}</span>
          </div>
        )}

        {/* University */}
        {universityName && (
          <div 
            className="flex items-center gap-2"
            style={{ color: NAVY, opacity: 0.7 }}
          >
            <Building2 size={16} style={{ color: GOLD }} />
            <span>{universityName}</span>
          </div>
        )}
      </div>
    </div>
  );
}