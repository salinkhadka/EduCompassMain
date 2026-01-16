import React, { useState, useEffect } from 'react';
import { useProfile, useUpdateProfile, useChangePassword } from '../hooks/useUser';
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  MapPin, 
  BookOpen,
  Camera,
  Save,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Clock // Added Clock icon
} from 'lucide-react';

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function UserSettingsPage() {
  const { data: profileData, isLoading: profileLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();
  
  const [activeTab, setActiveTab] = useState('personal');
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const [personalInfo, setPersonalInfo] = useState({
    username: '',
    email: '',
    phone: '',
    profilePhoto: null,
    profilePhotoPreview: null
  });

  const [academicInfo, setAcademicInfo] = useState({
    preferredCountry: '',
    degreeLevel: '',
    studentStatus: '',
    fieldOfStudy: ''
  });

  const [securityInfo, setSecurityInfo] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  useEffect(() => {
    if (profileData?.data) {
      const profile = profileData.data;
      const photoUrl = profile.profilePhoto 
        ? `http://localhost:3000/uploads/${profile.profilePhoto}`
        : null;
      
      setPersonalInfo({
        username: profile.username || '',
        email: profile.email || '',
        phone: profile.phone || '',
        profilePhoto: null,
        profilePhotoPreview: photoUrl
      });
      setAcademicInfo({
        preferredCountry: profile.preferredCountry || '',
        degreeLevel: profile.degreeLevel || '',
        studentStatus: profile.studentStatus || '',
        fieldOfStudy: profile.fieldOfStudy || ''
      });
    }
  }, [profileData]);

  // Gamification: Calculate completion percentage
  const calculateCompletion = () => {
    const fields = [
      personalInfo.username,
      personalInfo.phone,
      personalInfo.profilePhotoPreview,
      academicInfo.preferredCountry,
      academicInfo.degreeLevel,
      academicInfo.studentStatus,
      academicInfo.fieldOfStudy,
    ];

    const filledFields = fields.filter(
      (field) => field && field.toString().trim() !== ""
    ).length;

    return Math.round((filledFields / fields.length) * 100);
  };

  const completion = calculateCompletion();

  // Time Estimation Logic
  const calculateEstimatedTime = () => {
    let seconds = 0;
    
    // Heavier tasks
    if (!personalInfo.profilePhotoPreview) seconds += 60; // Finding/uploading photo
    if (!academicInfo.fieldOfStudy) seconds += 45; // Typing text
    if (!personalInfo.username) seconds += 30;
    
    // Quick tasks (Dropdowns/Short inputs)
    if (!personalInfo.phone) seconds += 30;
    if (!academicInfo.preferredCountry) seconds += 20;
    if (!academicInfo.degreeLevel) seconds += 20;
    if (!academicInfo.studentStatus) seconds += 20;

    // Return minutes, rounded up. If 0 seconds but not complete, say 1 min.
    if (seconds === 0 && completion < 100) return 1;
    return Math.ceil(seconds / 60);
  };

  const estimatedMinutes = calculateEstimatedTime();

  // Track 100% completion for celebration with confetti
  useEffect(() => {
    if (completion === 100 && !showCelebration) {
      setShowCelebration(true);
      
      // Generate confetti particles
      const newConfetti = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 1,
        color: ['#d4af37', '#1a3a52', '#10b981', '#f97316', '#3b82f6'][Math.floor(Math.random() * 5)]
      }));
      setConfetti(newConfetti);
      
      setTimeout(() => {
        setShowCelebration(false);
        setConfetti([]);
      }, 3000);
    }
  }, [completion]);

  // Get progress bar color based on completion
  const getProgressColor = () => {
    if (completion === 100) return '#10b981'; // Green
    if (completion >= 67) return GOLD; // Gold/Yellow
    if (completion >= 34) return '#f97316'; // Orange
    return '#ef4444'; // Red
  };

  // Check section completion
  const isPersonalSectionComplete = () => {
    return personalInfo.username && personalInfo.phone && personalInfo.profilePhotoPreview;
  };

  const isAcademicSectionComplete = () => {
    return academicInfo.preferredCountry && academicInfo.degreeLevel && 
           academicInfo.studentStatus && academicInfo.fieldOfStudy;
  };

  // Get next incomplete field for quick wins
  const getNextQuickWin = () => {
    if (!personalInfo.phone) return { field: 'Phone number', tab: 'personal' };
    if (!personalInfo.profilePhotoPreview) return { field: 'Profile photo', tab: 'personal' };
    if (!academicInfo.preferredCountry) return { field: 'Study destination', tab: 'academic' };
    if (!academicInfo.degreeLevel) return { field: 'Degree level', tab: 'academic' };
    if (!academicInfo.studentStatus) return { field: 'Student status', tab: 'academic' };
    if (!academicInfo.fieldOfStudy) return { field: 'Field of study', tab: 'academic' };
    return null;
  };

  const nextQuickWin = getNextQuickWin();

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validatePersonalInfo = () => {
    const newErrors = {};
    if (!personalInfo.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!personalInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalInfo.email)) {
      newErrors.email = 'Invalid email format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateSecurityInfo = () => {
    const newErrors = {};
    if (!securityInfo.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    if (!securityInfo.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (securityInfo.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    }
    if (securityInfo.newPassword !== securityInfo.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast('File size must be less than 5MB', 'error');
        return;
      }
      if (!file.type.startsWith('image/')) {
        showToast('Please select an image file', 'error');
        return;
      }
      setPersonalInfo({
        ...personalInfo,
        profilePhoto: file,
        profilePhotoPreview: URL.createObjectURL(file)
      });
    }
  };

  const handlePersonalInfoSave = async () => {
    if (!validatePersonalInfo()) return;

    try {
      const formData = new FormData();
      formData.append('username', personalInfo.username);
      formData.append('phone', personalInfo.phone);
      if (personalInfo.profilePhoto) {
        formData.append('profilePhoto', personalInfo.profilePhoto);
      }

      await updateProfile.mutateAsync(formData);
      showToast('Personal information updated successfully');
      setErrors({});
      setPersonalInfo(prev => ({ ...prev, profilePhoto: null }));
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update profile', 'error');
    }
  };

  const handleAcademicInfoSave = async () => {
    try {
      await updateProfile.mutateAsync(academicInfo);
      showToast('Academic preferences updated successfully');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update preferences', 'error');
    }
  };

  const handlePasswordChange = async () => {
    if (!validateSecurityInfo()) return;

    try {
      await changePassword.mutateAsync({
        currentPassword: securityInfo.currentPassword,
        newPassword: securityInfo.newPassword
      });
      showToast('Password changed successfully!');
      setSecurityInfo({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setErrors({});
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to change password';
      showToast(message, 'error');
    }
  };

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div 
            className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4"
            style={{ borderColor: GOLD }}
          ></div>
          <p className="text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User, complete: isPersonalSectionComplete() },
    { id: 'academic', label: 'Academic Profile', icon: GraduationCap, complete: isAcademicSectionComplete() },
    { id: 'security', label: 'Security', icon: Lock, complete: false }
  ];

  return (
    <div className="space-y-6 relative">
      {/* Confetti Animation */}
      {showCelebration && confetti.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {confetti.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-3 h-3 opacity-0"
              style={{
                left: `${particle.left}%`,
                top: '-20px',
                backgroundColor: particle.color,
                animation: `confettiFall ${particle.duration}s ease-in forwards`,
                animationDelay: `${particle.delay}s`,
                transform: 'rotate(45deg)',
                borderRadius: '2px'
              }}
            />
          ))}
          <style>{`
            @keyframes confettiFall {
              0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
              }
              100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h1 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>
          Account Settings
        </h1>
        <p className="text-gray-600">Manage your profile and preferences</p>

        {/* Gamification: Profile Completion */}
        <div className="mt-5">
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="font-medium" style={{ color: NAVY }}>
              Profile Completion
            </span>
            
            <div className="flex items-center gap-3">
              {completion < 100 && (
                <span className="flex items-center gap-1.5 text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full text-xs font-medium">
                  <Clock className="h-3 w-3" />
                  ~{estimatedMinutes} min{estimatedMinutes > 1 ? 's' : ''} left
                </span>
              )}
              <span className="font-semibold text-lg" style={{ color: getProgressColor() }}>
                {completion}%
              </span>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden relative">
            <div
              className="h-3 rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${completion}%`,
                backgroundColor: getProgressColor(),
              }}
            />
            {showCelebration && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white animate-pulse" />
              </div>
            )}
          </div>

          {completion === 100 ? (
            <div 
              className="mt-3 p-3 rounded-lg flex items-center gap-2 text-white font-medium animate-pulse"
              style={{ backgroundColor: '#10b981' }}
            >
              <CheckCircle className="h-5 w-5" />
              <span>Profile Completed! 🎉 You're all set for success!</span>
            </div>
          ) : nextQuickWin && (
            <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-medium text-blue-900">Quick Win: </span>
                      <span className="text-blue-700">
                        Add your <span className="font-semibold">{nextQuickWin.field}</span> to boost your profile
                        {nextQuickWin.tab !== activeTab && (
                          <button
                            onClick={() => setActiveTab(nextQuickWin.tab)}
                            className="ml-1 underline hover:text-blue-900"
                          >
                            (Go to {nextQuickWin.tab === 'personal' ? 'Personal Info' : 'Academic Profile'})
                          </button>
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setErrors({});
                  }}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors border-b-2 relative ${
                    !tab.complete && tab.id !== 'security' ? 'animate-pulse' : ''
                  }`}
                  style={{
                    borderBottomColor: activeTab === tab.id ? GOLD : 'transparent',
                    color: activeTab === tab.id ? GOLD : '#6b7280',
                    animationDuration: '2s'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) e.currentTarget.style.color = NAVY;
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) e.currentTarget.style.color = '#6b7280';
                  }}
                >
                  <Icon className="h-5 w-5" />
                  {tab.label}
                  {tab.complete && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'personal' && (
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <img
                    src={personalInfo.profilePhotoPreview || '/iconpro.avif'}
                    alt="Profile"
                    className="h-24 w-24 rounded-full object-cover border-4"
                    style={{ borderColor: personalInfo.profilePhotoPreview ? GOLD : '#e5e7eb' }}
                  />
                  <label 
                    className="absolute bottom-0 right-0 p-2 rounded-full cursor-pointer transition-colors"
                    style={{ backgroundColor: GOLD }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#c49d2e'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = GOLD}
                  >
                    <Camera className="h-4 w-4 text-white" />
                    <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                  </label>
                  {!personalInfo.profilePhotoPreview && (
                    <div className="absolute -top-1 -right-1">
                      <span className="flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: NAVY }}>
                    Profile Photo
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">Upload a new profile photo (max 5MB)</p>
                  {!personalInfo.profilePhotoPreview && (
                    <p className="text-xs text-orange-600 font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Takes ~1 min
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Username
                    {personalInfo.username && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                </label>
                <input
                  type="text"
                  value={personalInfo.username}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, username: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
                  style={{ '--tw-ring-color': GOLD }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Address
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </div>
                </label>
                <input 
                  type="email" 
                  value={personalInfo.email} 
                  disabled 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600" 
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone Number
                    {personalInfo.phone && <CheckCircle className="h-4 w-4 text-green-500" />}
                    {!personalInfo.phone && (
                      <span className="text-xs text-orange-600 font-medium ml-1">⚡ Quick win!</span>
                    )}
                  </div>
                </label>
                <input
                  type="tel"
                  value={personalInfo.phone}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent"
                  style={{ '--tw-ring-color': GOLD }}
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {completion < 100 && !isPersonalSectionComplete() && (
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">💡 Tip:</span> Complete your personal info to reach{' '}
                    <span className="font-bold" style={{ color: GOLD }}>{Math.min(completion + 30, 100)}%</span> 🚀
                  </p>
                </div>
              )}

              <div className="pt-4">
                <button 
                  onClick={handlePersonalInfoSave} 
                  className="text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  style={{ backgroundColor: NAVY }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f2537'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = NAVY}
                >
                  <Save className="h-4 w-4" /> Save Personal Info
                </button>
              </div>
            </div>
          )}

          {activeTab === 'academic' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Preferred Study Destination
                    {academicInfo.preferredCountry && <CheckCircle className="h-4 w-4 text-green-500" />}
                    {!academicInfo.preferredCountry && (
                      <span className="text-xs text-orange-600 font-medium ml-1">⚡ Quick win!</span>
                    )}
                  </div>
                </label>
                <select
                  value={academicInfo.preferredCountry}
                  onChange={(e) => setAcademicInfo({ ...academicInfo, preferredCountry: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                  style={{ '--tw-ring-color': GOLD }}
                >
                  <option value="">Select a country</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Germany">Germany</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Degree Level
                    {academicInfo.degreeLevel && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                </label>
                <select
                  value={academicInfo.degreeLevel}
                  onChange={(e) => setAcademicInfo({ ...academicInfo, degreeLevel: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                  style={{ '--tw-ring-color': GOLD }}
                >
                  <option value="">Select degree level</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Masters">Masters</option>
                  <option value="PhD">PhD</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Certificate">Certificate</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    Student Status
                    {academicInfo.studentStatus && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                </label>
                <select
                  value={academicInfo.studentStatus}
                  onChange={(e) => setAcademicInfo({ ...academicInfo, studentStatus: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                  style={{ '--tw-ring-color': GOLD }}
                >
                  <option value="">Select status</option>
                  <option value="Planning 2025">Planning 2025</option>
                  <option value="Planning 2026">Planning 2026</option>
                  <option value="Planning 2027">Planning 2027</option>
                  <option value="Researching">Researching</option>
                  <option value="Applying">Applying</option>
                  <option value="Enrolled">Enrolled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Field of Study
                    {academicInfo.fieldOfStudy && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                </label>
                <input
                  type="text"
                  value={academicInfo.fieldOfStudy}
                  onChange={(e) => setAcademicInfo({ ...academicInfo, fieldOfStudy: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2"
                  style={{ '--tw-ring-color': GOLD }}
                  placeholder="e.g., Computer Science"
                />
              </div>

              {completion < 100 && !isAcademicSectionComplete() && (
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-900">
                    <span className="font-semibold">💡 Tip:</span> Complete your academic profile to reach{' '}
                    <span className="font-bold" style={{ color: GOLD }}>100%</span> and unlock your full potential! 🚀
                  </p>
                </div>
              )}

              <div className="pt-4">
                <button 
                  onClick={handleAcademicInfoSave} 
                  className="text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  style={{ backgroundColor: NAVY }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f2537'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = NAVY}
                >
                  <Save className="h-4 w-4" /> Save Academic Profile
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? 'text' : 'password'}
                    value={securityInfo.currentPassword}
                    onChange={(e) => setSecurityInfo({ ...securityInfo, currentPassword: e.target.value })}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 ${errors.currentPassword ? 'border-red-500' : 'border-gray-300'}`}
                    style={{ '--tw-ring-color': GOLD }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    value={securityInfo.newPassword}
                    onChange={(e) => setSecurityInfo({ ...securityInfo, newPassword: e.target.value })}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 ${errors.newPassword ? 'border-red-500' : 'border-gray-300'}`}
                    style={{ '--tw-ring-color': GOLD }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    value={securityInfo.confirmPassword}
                    onChange={(e) => setSecurityInfo({ ...securityInfo, confirmPassword: e.target.value })}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
                    style={{ '--tw-ring-color': GOLD }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPasswords.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handlePasswordChange} 
                  className="text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  style={{ backgroundColor: NAVY }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0f2537'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = NAVY}
                >
                  <Lock className="h-4 w-4" /> Change Password
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 ${
          toast.type === 'success' ? 'text-white' : 'bg-red-600 text-white'
        }`}
        style={toast.type === 'success' ? { backgroundColor: NAVY } : {}}
        >
          {toast.type === 'success' ? <CheckCircle className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
          {toast.message}
        </div>
      )}
    </div>
  );
}