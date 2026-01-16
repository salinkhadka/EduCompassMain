import React from "react";
import {
  MapPin,
  Building2,
  Star,
  Users,
  TrendingUp,
  Globe2,
} from "lucide-react";

export default function UniversitySidebar({ university }) {
  return (
    <div className="space-y-6">
      {/* Quick Facts */}
      <div className="bg-white p-6 rounded-xl border">
        <h3 className="font-bold mb-4 text-lg">Quick Facts</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="flex-1">
              <p className="text-xs text-gray-500">Location</p>
              <p className="font-semibold text-gray-900">
                {university.city}, {university.country}
              </p>
            </div>
          </div>

          {university.type && (
            <div className="flex items-start gap-3">
              <Building2 className="text-purple-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Institution Type</p>
                <p className="font-semibold text-gray-900">{university.type}</p>
              </div>
            </div>
          )}

          {university.totalStudents && (
            <div className="flex items-start gap-3">
              <Users className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Total Students</p>
                <p className="font-semibold text-gray-900">
                  {university.totalStudents.toLocaleString()}
                </p>
              </div>
            </div>
          )}

          {university.internationalStudentsPercentage && (
            <div className="flex items-start gap-3">
              <Globe2 className="text-orange-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="text-xs text-gray-500">International Students</p>
                <p className="font-semibold text-gray-900">
                  {university.internationalStudentsPercentage}%
                </p>
              </div>
            </div>
          )}

          {university.acceptanceRate && (
            <div className="flex items-start gap-3">
              <TrendingUp className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="text-xs text-gray-500">Acceptance Rate</p>
                <p className="font-semibold text-gray-900">
                  {university.acceptanceRate}%
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global Ranking */}
      {university.ranking && (
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white p-6 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Star size={20} />
            <h3 className="font-bold">Global Ranking</h3>
          </div>
          <p className="text-5xl font-bold mb-2">#{university.ranking}</p>
          <p className="text-blue-100 text-sm">World University Rankings</p>
        </div>
      )}

      {/* Cost Range */}
      {(university.tuitionMin || university.tuitionMax) && (
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold mb-3">Annual Tuition Range</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">From</span>
              <span className="font-bold text-green-600">
                ${university.tuitionMin?.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Up to</span>
              <span className="font-bold text-blue-600">
                ${university.tuitionMax?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Major Intakes */}
      {university.majorIntakes && university.majorIntakes.length > 0 && (
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold mb-3">Application Intakes</h3>
          <div className="flex flex-wrap gap-2">
            {university.majorIntakes.map((intake, idx) => (
              <span
                key={idx}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {intake}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}