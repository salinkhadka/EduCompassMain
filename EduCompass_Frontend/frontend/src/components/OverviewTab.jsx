import React from "react";
import { Users, TrendingUp, Globe2, DollarSign } from "lucide-react";

export default function OverviewTab({ university }) {
  return (
    <div className="space-y-6">
      {/* Description */}
      <div className="bg-white p-6 rounded-xl border">
        <h2 className="text-2xl font-bold mb-4">About</h2>
        <p className="text-gray-700 leading-relaxed">{university.description}</p>
        {university.tagline && (
          <p className="text-blue-600 font-medium mt-4 italic">
            "{university.tagline}"
          </p>
        )}
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-2 gap-4">
        {university.totalStudents && (
          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-blue-600" size={24} />
              <h3 className="font-semibold text-gray-700">Total Students</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {university.totalStudents.toLocaleString()}
            </p>
          </div>
        )}

        {university.acceptanceRate && (
          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="text-green-600" size={24} />
              <h3 className="font-semibold text-gray-700">Acceptance Rate</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {university.acceptanceRate}%
            </p>
          </div>
        )}

        {university.internationalStudentsPercentage && (
          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center gap-3 mb-2">
              <Globe2 className="text-purple-600" size={24} />
              <h3 className="font-semibold text-gray-700">International Students</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {university.internationalStudentsPercentage}%
            </p>
          </div>
        )}

        {(university.livingCostMin || university.livingCostMax) && (
          <div className="bg-white p-6 rounded-xl border">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="text-orange-600" size={24} />
              <h3 className="font-semibold text-gray-700">Living Cost (Annual)</h3>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              ${university.livingCostMin?.toLocaleString()} - $
              {university.livingCostMax?.toLocaleString()}
            </p>
          </div>
        )}
      </div>

      {/* Major Intakes */}
      {university.majorIntakes && university.majorIntakes.length > 0 && (
        <div className="bg-white p-6 rounded-xl border">
          <h3 className="font-bold text-lg mb-3">Major Intakes</h3>
          <div className="flex gap-3">
            {university.majorIntakes.map((intake, idx) => (
              <span
                key={idx}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium"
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