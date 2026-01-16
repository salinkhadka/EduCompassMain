import React, { useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useScholarship } from '../hooks/useScholarships';
import { useSavedScholarships, useSaveScholarship, useRemoveSavedScholarship } from '../hooks/useSaved';
import { AuthContext } from '../auth/AuthProvider';
import { Bookmark, Share2, Clock, Check, GraduationCap, Clock as Duration, BookOpen, Building2 } from 'lucide-react';

export default function ScholarshipDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const [toast, setToast] = useState(null);

  // Fetch scholarship details
  const { data: scholarshipData, isLoading } = useScholarship(id);
  const scholarship = scholarshipData?.data;

  // Check if this is a course-specific scholarship
  const isCourseSpecific = scholarship?.courseIds && scholarship.courseIds.length > 0;

  // Saved scholarships functionality
  const { data: savedData } = useSavedScholarships({ enabled: isAuthenticated });
  const saveScholarship = useSaveScholarship();
  const removeSavedScholarship = useRemoveSavedScholarship();
  
  const savedIds = new Set(
    (savedData?.data || []).map((item) => item.scholarshipId)
  );
  
  const isSaved = scholarship && savedIds.has(scholarship._id);

  const showToast = (message, duration = 3000) => {
    setToast(message);
    setTimeout(() => setToast(null), duration);
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      showToast('Please login to save scholarships', 4000);
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    try {
      if (isSaved) {
        await removeSavedScholarship.mutateAsync(scholarship._id);
        showToast('Removed from saved');
      } else {
        const scholarshipPayload = {
          scholarshipId: scholarship._id,
          scholarshipName: scholarship.name,
          provider: scholarship.provider || 'N/A',
          amount: scholarship.amount || 'N/A',
          deadline: scholarship.deadline || null
        };
        
        await saveScholarship.mutateAsync(scholarshipPayload);
        showToast('Saved successfully');
      }
    } catch (error) {
      console.error('Save error:', error);
      
      if (error.response?.status === 401) {
        showToast('Session expired. Please login again');
        setTimeout(() => navigate('/login'), 2000);
      } else if (error.response?.status === 400) {
        showToast(error.response?.data?.message || 'Already saved');
      } else {
        showToast(error.response?.data?.message || 'Failed to save. Please try again.');
      }
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      showToast('Link copied to clipboard!');
    }).catch(() => {
      showToast('Failed to copy link');
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3a52] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading scholarship details...</p>
        </div>
      </div>
    );
  }

  if (!scholarship) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Scholarship not found</h1>
          <button
            onClick={() => navigate('/scholarships')}
            className="bg-[#1a3a52] text-white px-6 py-3 rounded-lg hover:bg-[#142d3f] transition-colors"
          >
            Back to Scholarships
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="text-sm text-gray-600">
            <span className="hover:text-[#1a3a52] cursor-pointer" onClick={() => navigate('/scholarships')}>
              Scholarships
            </span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{scholarship.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Title Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {scholarship.name}
                  </h1>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-[#1a3a52] text-white rounded-full text-sm font-medium">
                      {scholarship.provider}
                    </span>
                    <span className="px-3 py-1 bg-[#d4af37] text-white rounded-full text-sm font-medium">
                      {scholarship.amount}
                    </span>
                    {isCourseSpecific ? (
                      <span className="px-3 py-1 bg-[#1a3a52]/10 text-[#1a3a52] rounded-full text-sm font-medium flex items-center gap-1">
                        <GraduationCap size={14} />
                        Course-Specific
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-sm font-medium">
                        General Scholarship
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleSave}
                  disabled={saveScholarship.isPending || removeSavedScholarship.isPending}
                  className={`px-6 py-3 rounded-lg flex items-center gap-2 font-medium whitespace-nowrap ml-4 transition-colors ${
                    isSaved
                      ? 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                      : 'bg-[#d4af37] hover:bg-[#c19b2f] text-white'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save scholarship'}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="text-sm text-gray-600 mb-6">
                {!isAuthenticated && (
                  <span>
                    <button onClick={() => navigate('/login')} className="text-[#1a3a52] hover:underline font-medium">
                      Sign in
                    </button>
                    {' '}to save, track and organize scholarships across devices.
                  </span>
                )}
              </div>

              <div className="pt-6 border-t border-gray-200">
                <button
                  onClick={() => scrollToSection('overview')}
                  className="text-[#1a3a52] hover:underline text-sm font-medium"
                >
                  Meet this scholarship's offers
                </button>
              </div>
            </div>

            {/* Applicable Courses Section - Only if course-specific */}
            {isCourseSpecific && (
              <div className="bg-gradient-to-br from-[#1a3a52]/5 to-[#1a3a52]/10 rounded-lg border-2 border-[#1a3a52]/30 p-8 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#1a3a52] rounded-full flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Applicable for These Courses Only</h2>
                    <p className="text-sm text-[#1a3a52]">
                      This scholarship is designed specifically for students enrolled in the following {scholarship.courseIds.length} course{scholarship.courseIds.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {scholarship.courseIds.map((course) => (
                    <button
                      key={course._id}
                      onClick={() => navigate(`/courses/${course._id}`)}
                      className="w-full bg-white border-2 border-[#1a3a52]/20 rounded-lg p-4 hover:shadow-md hover:border-[#1a3a52] transition-all text-left group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-[#1a3a52] transition-colors">
                            {course.name}
                          </h3>
                          <div className="flex flex-wrap gap-3 text-sm">
                            {course.level && (
                              <span className="flex items-center gap-1 text-gray-600">
                                <GraduationCap size={14} />
                                {course.level === 'UG' ? 'Undergraduate' : 
                                 course.level === 'PG' ? 'Postgraduate' : course.level}
                              </span>
                            )}
                            {course.field && (
                              <span className="flex items-center gap-1 text-gray-600">
                                <BookOpen size={14} />
                                {course.field}
                              </span>
                            )}
                            {course.duration && (
                              <span className="flex items-center gap-1 text-gray-600">
                                <Duration size={14} />
                                {course.duration}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="ml-4 text-right">
                          <span className="text-sm text-[#1a3a52] group-hover:text-[#d4af37] font-medium">
                            View Course →
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-[#1a3a52]/10 rounded-lg">
                  <p className="text-sm text-[#1a3a52]">
                    <strong>Note:</strong> You must be enrolled or planning to enroll in one of these courses to be eligible for this scholarship.
                  </p>
                </div>
              </div>
            )}

            {/* Overview Section */}
            <div id="overview" className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed">{scholarship.overview}</p>
            </div>

            {/* University Info - if available */}
            {scholarship.universityId && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 className="text-[#1a3a52]" />
                  Partner University
                </h2>
                <button
                  onClick={() => navigate(`/universities/${scholarship.universityId._id}`)}
                  className="w-full text-left border-2 border-[#1a3a52]/20 rounded-lg p-5 hover:shadow-md hover:border-[#1a3a52] transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-xl mb-2 group-hover:text-[#1a3a52] transition-colors">
                        {scholarship.universityId.name}
                      </h3>
                      {(scholarship.universityId.city || scholarship.universityId.country) && (
                        <p className="text-gray-600">
                          {[scholarship.universityId.city, scholarship.universityId.country].filter(Boolean).join(', ')}
                        </p>
                      )}
                    </div>
                    <span className="text-sm text-[#1a3a52] group-hover:text-[#d4af37] font-medium">
                      View University →
                    </span>
                  </div>
                </button>
              </div>
            )}

            {/* Eligibility Criteria */}
            {scholarship.eligibility && scholarship.eligibility.length > 0 && (
              <div id="eligibility" className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">Eligibility criteria</h2>
                  <button
                    onClick={() => scrollToSection('eligibility')}
                    className="text-[#1a3a52] hover:underline text-sm font-medium"
                  >
                    Who can apply
                  </button>
                </div>
                <ul className="space-y-3">
                  {scholarship.eligibility.map((criteria, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Award Amount & Duration */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Award amount & duration</h2>
                <button className="text-[#1a3a52] hover:underline text-sm font-medium">
                  Funding details
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Tuition coverage</h3>
                  <p className="text-gray-700">{scholarship.amount}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Living stipend</h3>
                  <p className="text-gray-700">Varies per semester</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Duration</h3>
                  <p className="text-gray-700">4 semesters (renewable)</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Additional support</h3>
                  <p className="text-gray-700">Mentoring & research opportunities</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-6">
                Continuation of funding is subject to maintaining excellent academic standing and regular progress in the
                degree programme.
              </p>
            </div>

            {/* Application Steps */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Application steps</h2>
                <button className="text-[#1a3a52] hover:underline text-sm font-medium">
                  How to apply
                </button>
              </div>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-[#1a3a52] text-white rounded-full flex items-center justify-center font-semibold">
                    1
                  </span>
                  <div>
                    <p className="text-gray-700">
                      <strong>Check eligibility:</strong> Review the programme application requirements carefully and ensure you meet all eligibility criteria.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-[#1a3a52] text-white rounded-full flex items-center justify-center font-semibold">
                    2
                  </span>
                  <div>
                    <p className="text-gray-700">
                      <strong>Complete the scholarship form:</strong> Fill out the application available through the university application portal.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-[#1a3a52] text-white rounded-full flex items-center justify-center font-semibold">
                    3
                  </span>
                  <div>
                    <p className="text-gray-700">
                      <strong>Gather supporting documents:</strong> Collect transcripts, recommendation letters, and your statement of purpose.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-[#1a3a52] text-white rounded-full flex items-center justify-center font-semibold">
                    4
                  </span>
                  <div>
                    <p className="text-gray-700">
                      <strong>Submit your application:</strong> Review everything carefully and submit before the deadline.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            {/* Required Documents */}
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">Required documents</h2>
                <button className="text-[#1a3a52] hover:underline text-sm font-medium">
                  Be ready to upload
                </button>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Official transcripts from all previous universities attended.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Up-to-date curriculum vitae (CV) with academic and research experience.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Statement of purpose outlining your education goals and fit.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Two letters of recommendation from academic referees.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Language proficiency certificate (IELTS, TOEFL, or equivalent).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">
                    Copy of passport or national ID for identification.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="sticky top-8">
              {/* Scholarship Summary Card */}
              <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-600">Application Deadline</span>
                  {scholarship.deadline && (
                    <span className="text-sm text-gray-400 ml-auto">
                      {scholarship.deadline}
                    </span>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Scholarship summary</h3>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type</span>
                      <span className={`font-medium ${isCourseSpecific ? 'text-[#1a3a52]' : 'text-[#d4af37]'}`}>
                        {isCourseSpecific ? 'Course-Specific' : 'General'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount</span>
                      <span className="font-medium text-gray-900">{scholarship.amount}</span>
                    </div>
                    
                    {scholarship.universityId?.name && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">University</span>
                        <span className="font-medium text-gray-900">{scholarship.universityId.name}</span>
                      </div>
                    )}
                    
                    {isCourseSpecific && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Courses</span>
                        <span className="font-medium text-[#1a3a52]">
                          {scholarship.courseIds.length} specific
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-gray-200 mt-6 pt-6">
                  {scholarship.deadline && (
                    <p className="text-sm text-gray-600 mb-3">
                      <strong>Application deadline:</strong> {scholarship.deadline}
                    </p>
                  )}
                  <button
                    onClick={handleSave}
                    disabled={saveScholarship.isPending || removeSavedScholarship.isPending}
                    className={`w-full px-4 py-3 rounded-lg flex items-center justify-center gap-2 font-medium mb-3 transition-colors ${
                      isSaved
                        ? 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                        : 'bg-[#d4af37] hover:bg-[#c19b2f] text-white'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                    {saveScholarship.isPending || removeSavedScholarship.isPending
                      ? 'Saving...'
                      : isSaved
                      ? 'Saved'
                      : 'Save scholarship'}
                  </button>
                  <button
                    onClick={handleShare}
                    className="w-full text-[#1a3a52] hover:underline text-sm flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Share this scholarship
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-[#1a3a52] text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}