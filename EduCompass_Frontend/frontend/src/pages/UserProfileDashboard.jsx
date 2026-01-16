import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../hooks/useUser';
import { useSavedUniversities, useSavedScholarships } from '../hooks/useSaved';
import { useAllRecommendations } from '../hooks/useRecommendations';
import { 
  BookMarked, 
  Award, 
  TrendingUp, 
  Calendar,
  Search,
  ArrowRight,
  Clock,
  MapPin,
  Target,
  Star,
  Sparkles,
  GraduationCap
} from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function UserProfileDashboard() {
  const navigate = useNavigate();
  const { data: profileData } = useProfile();
  const { data: savedUnisData } = useSavedUniversities({ enabled: true });
  const { data: savedScholarshipsData } = useSavedScholarships({ enabled: true });
  
  // Fetch AI Recommendations
  const { data: recData, isLoading: recLoading } = useAllRecommendations();

  const profile = profileData?.data;
  const savedUniversities = savedUnisData?.data || [];
  const savedScholarships = savedScholarshipsData?.data || [];
  
  // Extract recommendations or fallback to empty arrays
  const recommendedUniversities = recData?.data?.universities || [];
  const recommendedCourses = recData?.data?.courses || [];

  // Calculate upcoming deadlines from saved scholarships
  const upcomingDeadlines = savedScholarships
    .filter(s => s.deadline)
    .map(s => ({
      id: s.scholarshipId,
      name: s.scholarshipName,
      deadline: s.deadline,
      provider: s.provider
    }))
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  // Quick stats
  const stats = [
    {
      label: 'Saved Universities',
      value: savedUniversities.length,
      icon: BookMarked,
      color: NAVY,
      bgColor: '#e8eef3',
      link: '/profile/universities'
    },
    {
      label: 'Saved Scholarships',
      value: savedScholarships.length,
      icon: Award,
      color: GOLD,
      bgColor: '#faf6ed',
      link: '/profile/scholarships'
    },
    {
      label: 'Upcoming Deadlines',
      value: upcomingDeadlines.length,
      icon: Calendar,
      color: '#d97706',
      bgColor: '#fef3c7'
    }
  ];

  // Recent activities
  const recentActivities = [
    ...(savedUniversities.slice(0, 2).map(u => ({
      type: 'university',
      title: typeof u.universityId === 'object' ? u.universityId.name : u.universityName,
      action: 'Saved university',
      time: 'Recently',
      icon: BookMarked
    }))),
    ...(savedScholarships.slice(0, 2).map(s => ({
      type: 'scholarship',
      title: s.scholarshipName,
      action: 'Saved scholarship',
      time: 'Recently',
      icon: Award
    })))
  ].slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div 
        className="rounded-xl p-8 text-white relative overflow-hidden"
        style={{ background: NAVY }}
      >
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back{profile?.firstName ? `, ${profile.firstName}` : ''}!
          </h1>
          <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            We've found {recommendedUniversities.length} universities and {recommendedCourses.length} programs that match your profile.
          </p>
        </div>
        {/* Decorative background element */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              onClick={() => stat.link && navigate(stat.link)}
              className={`rounded-xl p-6 border border-gray-200 ${
                stat.link ? 'cursor-pointer hover:shadow-md transition-shadow' : ''
              }`}
              style={{ backgroundColor: stat.bgColor }}
            >
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{ 
                    backgroundColor: 'white',
                    color: stat.color
                  }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-bold" style={{ color: NAVY }}>
                  {stat.value}
                </span>
              </div>
              <p className="text-sm font-medium" style={{ color: NAVY }}>
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Left Column (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Recommended Universities Section */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" style={{ color: GOLD }} />
                <h2 className="text-xl font-bold" style={{ color: NAVY }}>
                  Top University Matches
                </h2>
              </div>
              <button 
                onClick={() => navigate('/universities')}
                className="text-sm font-medium flex items-center gap-1 hover:underline"
                style={{ color: GOLD }}
              >
                View all matches
              </button>
            </div>
            
            {recLoading ? (
               <div className="space-y-4 animate-pulse">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="h-24 bg-gray-100 rounded-lg"></div>
                 ))}
               </div>
            ) : recommendedUniversities.length > 0 ? (
              <div className="space-y-4">
                {recommendedUniversities.slice(0, 3).map((uni) => (
                  <div
                    key={uni._id}
                    onClick={() => navigate(`/universities/${uni._id}`)}
                    className="group border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all hover:border-blue-300 cursor-pointer relative overflow-hidden"
                  >
                     {/* Recommendation Score Badge */}
                     <div 
                      className="absolute top-0 right-0 px-3 py-1 text-xs font-bold text-white rounded-bl-lg flex items-center gap-1"
                      style={{ backgroundColor: uni.recommendationScore >= 80 ? '#22c55e' : '#3b82f6' }}
                    >
                      <Star size={10} fill="currentColor" />
                      {Math.round(uni.recommendationScore)}% Match
                    </div>

                    <div className="flex items-start justify-between mb-2 mt-1">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1 group-hover:text-blue-700 transition-colors" style={{ color: NAVY }}>
                          {uni.name}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {uni.city}, {uni.country}
                          </span>
                          {uni.ranking && (
                            <span className="flex items-center gap-1">
                              <TrendingUp className="h-3.5 w-3.5 text-gray-400" />
                              Rank #{uni.ranking}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {uni.tuitionMin && (
                        <div className="text-right mt-6 sm:mt-0">
                          <div className="text-lg font-bold" style={{ color: GOLD }}>
                            ${uni.tuitionMin.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">/ year</div>
                        </div>
                      )}
                    </div>
                    
                    {/* Recommendation Reasons */}
                    {uni.recommendationReasons && uni.recommendationReasons.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-dashed border-gray-200">
                        <p className="text-xs text-gray-500 flex flex-wrap gap-2">
                          <span className="font-semibold text-gray-700">Why it matches:</span>
                          {uni.recommendationReasons.slice(0, 2).map((reason, idx) => (
                             <span key={idx} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                               {reason}
                             </span>
                          ))}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-gray-600 mb-4">
                  Complete your profile to get personalized AI recommendations
                </p>
                <button
                  onClick={() => navigate('/profile/settings')}
                  className="text-white px-4 py-2 rounded-lg transition-colors"
                  style={{ backgroundColor: NAVY }}
                >
                  Update Profile
                </button>
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4" style={{ color: NAVY }}>
              Recent Activity
            </h2>
            
            {recentActivities.length > 0 ? (
              <div className="space-y-3">
                {recentActivities.map((activity, idx) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div 
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: '#e8eef3', color: NAVY }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: NAVY }}>
                          {activity.title}
                        </p>
                        <p className="text-xs text-gray-600">{activity.action}</p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {activity.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-600 text-sm">No recent activity yet.</p>
            )}
          </div>
        </div>

        {/* Sidebar - Right Column (1/3) */}
        <div className="space-y-6">
          
          {/* Recommended Programs Widget */}
          <div 
            className="rounded-xl border p-6"
            style={{ 
              background: `linear-gradient(135deg, #faf6ed 0%, #fff 100%)`,
              borderColor: GOLD
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg shadow-sm" style={{ backgroundColor: GOLD }}>
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-bold" style={{ color: NAVY }}>
                Recommended Programs
              </h3>
            </div>
            
            {recLoading ? (
              <div className="space-y-2">
                <div className="h-10 bg-gray-100 rounded"></div>
                <div className="h-10 bg-gray-100 rounded"></div>
              </div>
            ) : recommendedCourses.length > 0 ? (
              <div className="space-y-3 mb-4">
                {recommendedCourses.slice(0, 3).map((course) => (
                  <div 
                    key={course._id} 
                    onClick={() => navigate(`/courses/${course._id}`)}
                    className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md cursor-pointer transition-all"
                  >
                    <div className="font-bold text-sm text-gray-800 line-clamp-1">{course.name}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                      <GraduationCap size={12} />
                      <span className="truncate">{course.universityId?.name || "University"}</span>
                    </div>
                     <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-50">
                        <span className="text-xs font-medium text-green-600">
                          {Math.round(course.recommendationScore)}% Match
                        </span>
                        <ArrowRight size={12} className="text-gray-400" />
                     </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-600 mb-3">
                Update your study preferences to see recommended courses here.
              </p>
            )}
            
            <button
              onClick={() => navigate('/courses')}
              className="w-full text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium shadow-sm"
              style={{ backgroundColor: NAVY }}
            >
              Explore All Courses
            </button>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold" style={{ color: NAVY }}>
                Saved Scholarships
              </h3>
              <button 
                onClick={() => navigate('/profile/scholarships')}
                className="text-sm font-medium hover:underline"
                style={{ color: GOLD }}
              >
                View all
              </button>
            </div>
            
            <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
              <Award className="h-4 w-4" style={{ color: GOLD }} />
              <span>{savedScholarships.length} scholarships saved</span>
            </div>

            {upcomingDeadlines.length > 0 ? (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Upcoming deadlines</p>
                {upcomingDeadlines.map((deadline, idx) => (
                  <div key={idx} className="border-l-4 pl-3 py-2 bg-orange-50 rounded-r-lg" style={{ borderColor: '#d97706' }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: NAVY }}>
                          {deadline.name}
                        </p>
                        <p className="text-xs text-gray-600 truncate">{deadline.provider}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs font-medium" style={{ color: '#d97706' }}>
                      <Clock className="h-3 w-3" />
                      <span>{new Date(deadline.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-sm text-gray-500 mb-2">No deadlines tracked</p>
                <button
                  onClick={() => navigate('/scholarships')}
                  className="text-sm font-medium hover:underline"
                  style={{ color: GOLD }}
                >
                  Find scholarships
                </button>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold mb-4" style={{ color: NAVY }}>
              Quick Actions
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => navigate('/universities')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2 text-gray-700"
              >
                <Search className="h-4 w-4" />
                Search Universities
              </button>
              <button
                onClick={() => navigate('/scholarships')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2 text-gray-700"
              >
                <Award className="h-4 w-4" />
                Find Scholarships
              </button>
              <button
                onClick={() => navigate('/compare')}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2 text-gray-700"
              >
                <TrendingUp className="h-4 w-4" />
                Compare Universities
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}