import React from "react";
import { ExternalLink, Calendar, DollarSign } from "lucide-react";

export default function ScholarshipsTab({ scholarships, isLoading }) {
  if (isLoading) {
    return <p className="text-gray-600">Loading scholarships...</p>;
  }

  if (!scholarships || scholarships.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border">
        <p className="text-gray-600">No scholarships available at this time.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border">
      <h2 className="text-2xl font-bold mb-6">Available Scholarships</h2>
      
      <div className="space-y-6">
        {scholarships.map((scholarship) => (
          <div
            key={scholarship._id}
            className="border rounded-lg p-5 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">
                  {scholarship.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {scholarship.provider}
                </p>
              </div>
              
              {scholarship.logo && (
                <img
                  src={`/scholarships/${scholarship.logo}`}
                  alt={scholarship.provider}
                  className="w-12 h-12 object-contain"
                />
              )}
            </div>

            {/* Amount & Deadline */}
            <div className="flex gap-6 mb-4">
              {scholarship.amount && (
                <div className="flex items-center gap-2 text-green-600">
                  <DollarSign size={18} />
                  <span className="font-semibold">{scholarship.amount}</span>
                </div>
              )}
              
              {scholarship.deadline && (
                <div className="flex items-center gap-2 text-blue-600">
                  <Calendar size={18} />
                  <span className="text-sm">Deadline: {scholarship.deadline}</span>
                </div>
              )}
            </div>

            {/* Overview */}
            {scholarship.overview && (
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                {scholarship.overview}
              </p>
            )}

            {/* Eligibility */}
            {scholarship.eligibility && scholarship.eligibility.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-sm text-gray-900 mb-2">
                  Eligibility Requirements:
                </h4>
                <ul className="list-disc list-inside space-y-1">
                  {scholarship.eligibility.map((req, idx) => (
                    <li key={idx} className="text-sm text-gray-600">
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Apply Link */}
            {scholarship.applyLink && (
              <a
                href={scholarship.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Apply Now
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}