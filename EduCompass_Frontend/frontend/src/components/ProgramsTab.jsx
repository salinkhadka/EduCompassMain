import React, { useState } from "react";
import { Clock, GraduationCap, DollarSign, BookOpen } from "lucide-react";

export default function ProgramsTab({ courses, isLoading }) {
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedField, setSelectedField] = useState("all");

  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-xl border">
        <p className="text-gray-600">Loading programs...</p>
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-xl border">
        <p className="text-gray-600">No programs available.</p>
      </div>
    );
  }

  // Get unique levels and fields for filters
  const levels = ["all", ...new Set(courses.map((c) => c.level).filter(Boolean))];
  const fields = ["all", ...new Set(courses.map((c) => c.field).filter(Boolean))];

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchLevel = selectedLevel === "all" || course.level === selectedLevel;
    const matchField = selectedField === "all" || course.field === selectedField;
    return matchLevel && matchField;
  });

  return (
    <div className="bg-white p-6 rounded-xl border">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Programs</h2>
        <span className="text-gray-600">
          {filteredCourses.length} {filteredCourses.length === 1 ? "program" : "programs"}
        </span>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Level
          </label>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level === "all" ? "All Levels" : level}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Field
          </label>
          <select
            value={selectedField}
            onChange={(e) => setSelectedField(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {fields.map((field) => (
              <option key={field} value={field}>
                {field === "all" ? "All Fields" : field}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Programs List */}
      <div className="space-y-4">
        {filteredCourses.map((course) => (
          <div
            key={course._id}
            className="border rounded-lg p-5 hover:shadow-md transition-shadow"
          >
            {/* Header */}
            <div className="mb-4">
              <h3 className="font-bold text-xl text-gray-900">{course.name}</h3>
              <div className="flex gap-3 mt-2">
                {course.level && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {course.level}
                  </span>
                )}
                {course.field && (
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                    {course.field}
                  </span>
                )}
              </div>
            </div>

            {/* Overview */}
            {course.overview && (
              <p className="text-gray-700 mb-4 leading-relaxed">
                {course.overview}
              </p>
            )}

            {/* Key Details */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {course.duration && (
                <div className="flex items-center gap-2">
                  <Clock className="text-gray-500" size={18} />
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-semibold text-gray-900">{course.duration}</p>
                  </div>
                </div>
              )}

              {course.tuitionFee && (
                <div className="flex items-center gap-2">
                  <DollarSign className="text-gray-500" size={18} />
                  <div>
                    <p className="text-xs text-gray-500">Tuition Fee (Annual)</p>
                    <p className="font-semibold text-gray-900">
                      ${course.tuitionFee.toLocaleString()}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Requirements */}
            {course.requirements && course.requirements.length > 0 && (
              <div className="border-t pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="text-blue-600" size={18} />
                  <h4 className="font-semibold text-gray-900">Requirements</h4>
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {course.requirements.map((req, idx) => (
                    <li key={idx} className="text-sm text-gray-600">
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}