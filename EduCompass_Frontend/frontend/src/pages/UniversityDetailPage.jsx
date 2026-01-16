// ✏️ UPDATED FILE
// Location: src/pages/UniversityDetailPage.jsx

import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Globe,
  Bookmark,
  BookmarkCheck,
  GitCompare,
  DollarSign,
  Users,
  GraduationCap,
  Award,
  TrendingUp,
  ExternalLink,
  CheckCircle2,
  Clock,
  FileText,
  Calendar
} from "lucide-react";

import { useUniversity, useSimilarUniversities } from "../hooks/useUniversities";
import {
  useSavedUniversities,
  useSaveUniversity,
  useRemoveSavedUniversity,
} from "../hooks/useSaved";
import { useCoursesByUniversity } from "../hooks/useCourses";
import { useScholarshipsByUniversity } from "../hooks/useScholarships";
import { AuthContext } from "../auth/AuthProvider";
import { useComparison } from "../Components/ComparisonContext";
import placeholderImage from "../assets/university-placeholder.jpg";

export default function UniversityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("overview");
  const [toast, setToast] = useState(null);

  // Comparison hook
  const { addToCompare, isInComparison } = useComparison();
  const isInCompare = isInComparison(id);

  // Fetch data
  const { data: universityData, isLoading } = useUniversity(id);
  const university = universityData?.data;

  const { data: coursesData, isLoading: coursesLoading } = useCoursesByUniversity(id);
  const courses = coursesData?.data || [];

  const { data: scholarshipsData, isLoading: scholarshipsLoading } = useScholarshipsByUniversity(id);
  const scholarships = scholarshipsData?.data || [];

  const { data: similarData } = useSimilarUniversities(id);
  const similarUniversities = similarData?.data || [];

  // Saved functionality
  const { data: savedData } = useSavedUniversities({ enabled: isAuthenticated });
  const saveUniversity = useSaveUniversity();
  const removeSavedUniversity = useRemoveSavedUniversity();

  const savedIds = new Set(
    (savedData?.data || []).map((item) => {
      if (typeof item.universityId === 'object' && item.universityId !== null) {
        return item.universityId._id;
      }
      return item.universityId;
    })
  );

  const isSaved = savedIds.has(id);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      showToast("Please login to save universities");
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    try {
      if (isSaved) {
        await removeSavedUniversity.mutateAsync(id);
        showToast("Removed from saved");
      } else {
        await saveUniversity.mutateAsync(id);
        showToast("Saved successfully");
      }
    } catch (error) {
      console.error("Save error:", error);

      if (error.response?.status === 401) {
        showToast("Session expired. Please login again");
        setTimeout(() => navigate('/login'), 2000);
      } else if (error.response?.status === 404) {
        showToast("University not found");
      } else {
        showToast(error.response?.data?.message || "Failed to save university");
      }
    }
  };

  const handleCompare = () => {
    const result = addToCompare(id);
    showToast(result.message);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3a52] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading university details...</p>
        </div>
      </div>
    );
  }

  if (!university) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">University not found</h2>
        <button
          onClick={() => navigate("/universities")}
          className="bg-[#1a3a52] text-white px-6 py-3 rounded-lg hover:bg-[#142d3f] transition-colors"
        >
          Browse Universities
        </button>
      </div>
    );
  }

  const avgTuition = university.tuitionMin && university.tuitionMax
    ? ((university.tuitionMin + university.tuitionMax) / 2).toLocaleString()
    : university.tuitionMin?.toLocaleString() || "N/A";

  const avgLiving = university.livingCostMin && university.livingCostMax
    ? ((university.livingCostMin + university.livingCostMax) / 2).toLocaleString()
    : university.livingCostMin?.toLocaleString() || "N/A";

  const tabs = [
    { id: "overview", label: "Overview & Requirements", icon: FileText },
    { id: "programs", label: "Programs", icon: GraduationCap },
    { id: "costs", label: "Costs & Aid", icon: DollarSign }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div className="relative bg-gradient-to-r from-[#1a3a52] to-[#0f2335] text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${placeholderImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a3a52]/95 to-[#0f2335]/90"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-8 py-10">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {university.ranking && (
                  <span className="px-3 py-1 bg-[#d4af37] text-white rounded-full text-sm font-medium">
                    #{university.ranking} Global
                  </span>
                )}
                {university.acceptanceRate && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-1">
                    <TrendingUp size={14} />
                    {university.acceptanceRate}% acceptance
                  </span>
                )}
                {university.type && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                    {university.type}
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-2">{university.name}</h1>
              {university.tagline && (
                <p className="text-blue-100 text-lg mb-4">{university.tagline}</p>
              )}
              <div className="flex flex-wrap gap-4 text-blue-100">
                <span className="flex items-center gap-2">
                  <MapPin size={18} />
                  {university.city}, {university.country}
                </span>
                {university.totalStudents && (
                  <span className="flex items-center gap-2">
                    <Users size={18} />
                    {university.totalStudents.toLocaleString()} students
                  </span>
                )}
                {university.website && (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Globe size={18} />
                    <span className="underline">Visit Website</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="bg-white text-[#1a3a52] px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors font-medium shadow-lg"
              >
                {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                {isSaved ? "Saved" : "Save"}
              </button>

              <button
                onClick={handleCompare}
                className={`border-2 px-6 py-3 rounded-lg flex items-center gap-2 transition-colors font-medium shadow-lg ${isInCompare
                    ? 'bg-[#d4af37] text-white border-[#d4af37]'
                    : 'border-white text-white hover:bg-white hover:text-[#1a3a52]'
                  }`}
              >
                <GitCompare size={20} />
                {isInCompare ? "In Comparison" : "Compare"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="grid grid-cols-4 gap-6">
            {university.ranking && (
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1a3a52]">#{university.ranking}</div>
                <div className="text-sm text-gray-600">World Ranking</div>
              </div>
            )}
            <div className="text-center">
              <div className="text-2xl font-bold text-[#d4af37]">${avgTuition}</div>
              <div className="text-sm text-gray-600">Avg Annual Tuition</div>
            </div>
            {university.acceptanceRate && (
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1a3a52]">{university.acceptanceRate}%</div>
                <div className="text-sm text-gray-600">Acceptance Rate</div>
              </div>
            )}
            {university.internationalStudentsPercentage && (
              <div className="text-center">
                <div className="text-2xl font-bold text-[#1a3a52]">{university.internationalStudentsPercentage}%</div>
                <div className="text-sm text-gray-600">International</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-8 flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition-colors border-b-2 flex items-center gap-2 ${activeTab === tab.id
                    ? "border-[#1a3a52] text-[#1a3a52]"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="col-span-2">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <GraduationCap className="text-[#1a3a52]" />
                  About {university.name}
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">{university.description}</p>

                <div className="grid grid-cols-3 gap-4">
                  {university.totalStudents && (
                    <div className="bg-[#1a3a52]/5 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Total Students</div>
                      <div className="font-semibold text-gray-900">{university.totalStudents.toLocaleString()}</div>
                    </div>
                  )}
                  {university.type && (
                    <div className="bg-[#1a3a52]/5 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">University Type</div>
                      <div className="font-semibold text-gray-900">{university.type}</div>
                    </div>
                  )}
                  {university.internationalStudentsPercentage && (
                    <div className="bg-[#1a3a52]/5 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">International</div>
                      <div className="font-semibold text-gray-900">{university.internationalStudentsPercentage}%</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-[#1a3a52]" />
                  Admission Requirements
                </h2>
                <div className="space-y-4">
                  {university.academicRequirements && university.academicRequirements.length > 0 && (
                    <div className="border-l-4 border-[#1a3a52] pl-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Academic Requirements</h3>
                      <ul className="space-y-2 text-gray-700">
                        {university.academicRequirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="text-[#d4af37] flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {university.languageRequirements && university.languageRequirements.length > 0 && (
                    <div className="border-l-4 border-[#d4af37] pl-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Language Requirements</h3>
                      <ul className="space-y-2 text-gray-700">
                        {university.languageRequirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="text-[#d4af37] flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {university.otherRequirements && university.otherRequirements.length > 0 && (
                    <div className="border-l-4 border-[#1a3a52]/50 pl-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Other Requirements</h3>
                      <ul className="space-y-2 text-gray-700">
                        {university.otherRequirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 size={18} className="text-[#d4af37] flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {university.applicationDeadlines && university.applicationDeadlines.length > 0 && (
                    <div className="bg-[#1a3a52]/5 rounded-lg p-4 mt-4">
                      <div className="flex items-start gap-3">
                        <Clock className="text-[#1a3a52] flex-shrink-0 mt-1" size={20} />
                        <div>
                          <div className="font-semibold text-gray-900 mb-2">Application Deadlines</div>
                          {university.applicationDeadlines.map((deadline, idx) => (
                            <div key={idx} className="text-gray-700">{deadline}</div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "programs" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <GraduationCap className="text-[#1a3a52]" />
                Available Programs
              </h2>
              {coursesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a3a52] mx-auto"></div>
                </div>
              ) : courses.length > 0 ? (
                <div className="space-y-4">
                  {courses.map((course) => (
                    <div key={course._id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md hover:border-[#1a3a52] transition-all cursor-pointer" onClick={() => navigate(`/courses/${course._id}`)}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">{course.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            {course.level && (
                              <span className="px-2 py-1 bg-[#1a3a52] text-white rounded text-xs font-medium">
                                {course.level === 'UG' ? 'Undergraduate' : 'Postgraduate'}
                              </span>
                            )}
                            {course.duration && (
                              <span className="flex items-center gap-1">
                                <Clock size={16} />
                                {course.duration}
                              </span>
                            )}
                          </div>
                        </div>
                        {course.tuitionFee && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#d4af37]">${course.tuitionFee.toLocaleString()}</div>
                            <div className="text-sm text-gray-600">per year</div>
                          </div>
                        )}
                      </div>
                      <button className="text-[#1a3a52] hover:underline text-sm font-medium flex items-center gap-1">
                        View program details
                        <ExternalLink size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">No programs available</p>
              )}
            </div>
          )}

          {activeTab === "costs" && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <DollarSign className="text-[#1a3a52]" />
                  Tuition & Fees
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1a3a52]/5 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Annual Tuition Range</div>
                    <div className="text-2xl font-bold text-[#1a3a52]">
                      ${university.tuitionMin?.toLocaleString()} - ${university.tuitionMax?.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">Average: ${avgTuition}</div>
                  </div>
                  <div className="bg-[#d4af37]/10 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Living Expenses Range</div>
                    <div className="text-2xl font-bold text-[#d4af37]">
                      ${university.livingCostMin?.toLocaleString()} - ${university.livingCostMax?.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">Average: ${avgLiving}/year</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Award className="text-[#d4af37]" />
                  Available Scholarships
                </h2>
                {scholarshipsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1a3a52] mx-auto"></div>
                  </div>
                ) : scholarships.length > 0 ? (
                  <div className="space-y-4">
                    {scholarships.map((scholarship) => (
                      <div key={scholarship._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-[#d4af37] transition-all">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2">{scholarship.name}</h3>
                            <div className="text-sm text-[#d4af37] font-medium mb-2">{scholarship.amount}</div>
                            {scholarship.deadline && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Calendar size={16} />
                                <span>Deadline: {scholarship.deadline}</span>
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => navigate(`/scholarships/${scholarship._id}`)}
                            className="text-[#1a3a52] hover:underline text-sm font-medium"
                          >
                            Learn more
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-8">No scholarships available</p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="col-span-1">
          <div className="sticky top-24 space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {university.website && (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#1a3a52] text-white px-4 py-3 rounded-lg hover:bg-[#142d3f] transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    Apply on Official Site
                    <ExternalLink size={16} />
                  </a>
                )}

                {university.website && (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full border border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    Request Information
                    <ExternalLink size={16} />
                  </a>
                )}
                {university.website && (
                  <a
                    href={university.website}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full border border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    Virtual Tour
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            {similarUniversities.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Similar Universities</h3>
                <div className="space-y-3">
                  {similarUniversities.slice(0, 3).map((uni) => (
                    <button
                      key={uni._id}
                      onClick={() => navigate(`/universities/${uni._id}`)}
                      className="w-full text-left p-3 rounded-lg hover:bg-[#1a3a52]/5 transition-colors border border-gray-200 hover:border-[#1a3a52]"
                    >
                      <div className="font-medium text-gray-900 mb-1">{uni.name}</div>
                      <div className="text-sm text-gray-600">{uni.city}, {uni.country}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1a3a52] text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {toast}
        </div>
      )}
    </div>
  );
}