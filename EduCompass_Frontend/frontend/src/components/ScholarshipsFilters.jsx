import React from "react";
import { Search, X, Filter } from "lucide-react";

// Color Constants
const NAVY = "#1a3a52";

export default function ScholarshipFilters({
  filters,
  onFilterChange,
  onReset,
}) {
  const countries = [
    { code: "us", name: "United States" },
    { code: "uk", name: "United Kingdom" },
    { code: "ca", name: "Canada" },
    { code: "au", name: "Australia" },
    { code: "jp", name: "Japan" },
  ];

  // Matches backend values exactly
  const courseLevels = [
    { code: "UG", name: "Undergraduate" },
    { code: "PG", name: "Postgraduate" },
    { code: "PhD", name: "PhD / Doctorate" },
  ];

  const courseFields = [
    "STEM",
    "Business",
    "Computer Science",
    "Medicine",
    "Arts",
  ];

  const hasActiveFilters =
    filters.q ||
    filters.country ||
    filters.courseLevel ||
    filters.courseField ||
    filters.minAmount ||
    filters.maxAmount ||
    filters.deadlineDate;

  return (
    <div className="w-full h-full bg-white p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5" style={{ color: NAVY }} />
          <h2 className="text-lg font-bold" style={{ color: NAVY }}>
            Filters
          </h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="text-sm font-medium hover:underline"
            style={{ color: NAVY }}
          >
            Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Search
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or provider..."
            value={filters.q || ""}
            onChange={(e) => onFilterChange("q", e.target.value)}
            className="w-full pl-10 pr-10 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: "#d1d5db" }}
            onFocus={(e) => {
              e.target.style.borderColor = NAVY;
              e.target.style.boxShadow = `0 0 0 1px ${NAVY}`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#d1d5db";
              e.target.style.boxShadow = "none";
            }}
          />
          {filters.q && (
            <button
              onClick={() => onFilterChange("q", "")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Country */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Study Destination
        </label>
        <select
          value={filters.country || ""}
          onChange={(e) => onFilterChange("country", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
          style={{ borderColor: "#d1d5db" }}
        >
          <option value="">All Countries</option>
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Course Level */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Course Level
        </label>
        <select
          value={filters.courseLevel || ""}
          onChange={(e) => onFilterChange("courseLevel", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
          style={{ borderColor: "#d1d5db" }}
        >
          <option value="">All Levels</option>
          {courseLevels.map((level) => (
            <option key={level.code} value={level.code}>
              {level.name}
            </option>
          ))}
        </select>
      </div>

      {/* Field of Study */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Field of Study
        </label>
        <select
          value={filters.courseField || ""}
          onChange={(e) => onFilterChange("courseField", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
          style={{ borderColor: "#d1d5db" }}
        >
          <option value="">All Fields</option>
          {courseFields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </div>

      {/* Scholarship Amount */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Scholarship Amount (USD)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minAmount || ""}
            onChange={(e) => onFilterChange("minAmount", e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: "#d1d5db" }}
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxAmount || ""}
            onChange={(e) => onFilterChange("maxAmount", e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm focus:outline-none"
            style={{ borderColor: "#d1d5db" }}
          />
        </div>
      </div>

      {/* Application Deadline */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
          Deadline Before
        </label>
        <input
          type="date"
          value={filters.deadlineDate || ""}
          onChange={(e) => onFilterChange("deadlineDate", e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none"
          style={{ borderColor: "#d1d5db" }}
        />
        <p className="text-xs text-gray-500 mt-1">
          Show scholarships with deadlines before this date
        </p>
      </div>
    </div>
  );
}