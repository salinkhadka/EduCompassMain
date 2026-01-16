import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useProfile } from '../hooks/useUser';
import { Home, BookMarked, Award, Settings } from 'lucide-react';
import UserProfileDashboard from '../pages/UserProfileDashboard';
import SavedUniversitiesPage from '../pages/SavedUniversitiesPage';
import SavedScholarshipsPage from '../pages/SavedScholarshipsPage';
import UserSettingsPage from '../pages/UserSettingsPage';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

const UserProfileLayout = () => {
  const { data: profileData, isLoading: profileLoading } = useProfile();
  const location = useLocation();

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div 
          className="animate-spin rounded-full h-12 w-12 border-b-2" 
          style={{ borderColor: GOLD }}
        ></div>
      </div>
    );
  }

  const profile = profileData?.data;

  // Construct the profile image URL exactly like in the Settings page
  const profileImageUrl = profile?.profilePhoto 
    ? `http://localhost:3000/uploads/${profile.profilePhoto}`
    : '/iconpro.avif';

  const navItems = [
    { path: '/profile', icon: Home, label: 'Overview' },
    { path: '/profile/universities', icon: BookMarked, label: 'Saved Universities' },
    { path: '/profile/scholarships', icon: Award, label: 'Scholarships' },
    { path: '/profile/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header 
        className="border-b px-6 py-4" 
        style={{ backgroundColor: NAVY, borderColor: NAVY }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo links to Homepage */}
          <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
            {/* <img src="/iconpro.avif" alt="EduCompass" className="h-10 w-10" /> */}
            <span className="text-xl font-semibold" style={{ color: GOLD }}>
              EduCompass
            </span>
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              className="text-sm font-medium transition-colors"
              style={{ color: 'white' }}
              onMouseEnter={(e) => e.target.style.color = GOLD}
              onMouseLeave={(e) => e.target.style.color = 'white'}
            >
              Go to Homepage
            </Link>
            <div className="flex items-center gap-3 pl-6 border-l" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
              <img 
                src={profileImageUrl} 
                alt={profile?.username || 'User'} 
                className="h-10 w-10 rounded-full border-2 object-cover"
                style={{ borderColor: GOLD }}
              />
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-white">
                  {profile?.username || 'Student'}
                </p>
                <p className="text-xs" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                   {profile?.studentStatus || 'Member'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex gap-6 p-6">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0">
          <nav className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
                  style={{
                    backgroundColor: isActive ? NAVY : 'transparent',
                    color: isActive ? 'white' : '#4b5563',
                    boxShadow: isActive ? '0 4px 6px -1px rgba(26, 58, 82, 0.1), 0 2px 4px -1px rgba(26, 58, 82, 0.06)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <Icon 
                    className="h-5 w-5" 
                    style={{ color: isActive ? GOLD : '#9ca3af' }}
                  />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <p 
              className="text-xs font-semibold uppercase tracking-wider" 
              style={{ color: NAVY, opacity: 0.6 }}
            >
              Account
            </p>
            <p className="text-sm font-medium mt-2 truncate" style={{ color: NAVY }}>
              {profile?.email}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<UserProfileDashboard />} />
            <Route path="/universities" element={<SavedUniversitiesPage />} />
            <Route path="/scholarships" element={<SavedScholarshipsPage />} />
            <Route path="/settings" element={<UserSettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default UserProfileLayout;