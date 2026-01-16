import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ChevronDown, User, LogOut, Settings, AlertCircle } from "lucide-react";
import { AuthContext } from "../auth/AuthProvider";
import userProfilePlaceholder from "../assets/iconpro.avif";
import Logo from "../assets/Logo1.png";

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  
  // State for Dropdown
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  // State for Logout Confirmation Modal
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const dropdownRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Profile Image Logic
  const profileImageUrl = user?.profilePhoto
    ? user.profilePhoto.startsWith("http")
      ? user.profilePhoto
      : `http://localhost:3000/uploads/${user.profilePhoto}`
    : userProfilePlaceholder;

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ 1. Trigger the Confirmation Modal
  const handleLogoutClick = () => {
    setDropdownOpen(false); 
    setShowLogoutConfirm(true); 
  };

  // ✅ 2. Actually Logout
  const confirmLogout = () => {
    logout();
    setShowLogoutConfirm(false);
    navigate("/");
  };

  // ✅ 3. Cancel Logout
  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Universities", path: "/universities" },
    { name: "Scholarships", path: "/scholarships" },
    { name: "Courses", path: "/courses" },
    { name: "Compare", path: "/compare" },
  ];

  return (
    <>
      <nav className="w-full border-b shadow-sm" style={{ backgroundColor: NAVY, borderColor: NAVY }}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3 w-[300px]">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="h-16 w-16 flex items-center justify-center bg-white rounded-lg p-2 shadow-sm">
                <img 
                  src={Logo} 
                  alt="EduCompass Logo" 
                  className="h-full w-full object-cover scale-140 transition-transform group-hover:scale-160"
                />
              </div>
              <span className="font-bold text-2xl transition-colors" style={{ color: GOLD }}>
                EduCompass
              </span>
            </Link>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-14 text-lg font-semibold">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              
              return (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className="transition-colors relative py-1" 
                  style={{ color: isActive ? GOLD : 'white' }}
                  onMouseEnter={(e) => e.target.style.color = GOLD}
                  onMouseLeave={(e) => {
                    if (!isActive) e.target.style.color = 'white';
                  }}
                >
                  {link.name}
                  {isActive && (
                    <span 
                      className="absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-all"
                      style={{ backgroundColor: GOLD }} 
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Auth Section */}
          <div className="ml-auto flex items-center gap-5">
            {isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg transition"
                  style={{ backgroundColor: dropdownOpen ? 'rgba(255, 255, 255, 0.1)' : 'transparent' }}
                  onMouseEnter={(e) => !dropdownOpen && (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
                  onMouseLeave={(e) => !dropdownOpen && (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <img
                    src={profileImageUrl}
                    alt={user.username}
                    className="w-9 h-9 rounded-full object-cover border-2"
                    style={{ borderColor: GOLD }}
                  />
                  <span className="text-sm font-medium text-white">
                    {user.username}
                  </span>
                  <ChevronDown
                    size={16}
                    color="white"
                    className={`transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border rounded-xl shadow-xl py-2 z-50" style={{ borderColor: NAVY }}>
                    <Link
                      to="/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 transition-colors"
                      style={{ color: NAVY }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${GOLD}20`}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <User size={18} />
                      Profile Dashboard
                    </Link>

                    <Link
                      to="/profile/settings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 transition-colors"
                      style={{ color: NAVY }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${GOLD}20`}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <Settings size={18} />
                      Settings
                    </Link>

                    <hr className="my-1" style={{ borderColor: '#e5e7eb' }} />

                    <button
                      onClick={handleLogoutClick}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 transition-colors"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2.5 font-semibold rounded-lg transition-all"
                style={{ backgroundColor: GOLD, color: NAVY }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#c49d2e';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = GOLD;
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* ✅ LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        // CHANGED: reduced black opacity to 20% (bg-black/20) and increased blur (backdrop-blur-md)
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-sm p-6 transform scale-100 transition-all border border-gray-100">
            <div className="flex flex-col items-center text-center">
              
              {/* Icon */}
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4 text-red-600">
                <AlertCircle size={32} />
              </div>

              {/* Text */}
              <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>
                Sign Out?
              </h3>
              <p className="text-gray-500 mb-6">
                Are you sure you want to log out of your account?
              </p>

              {/* Buttons */}
              <div className="flex gap-3 w-full">
                <button
                  onClick={cancelLogout}
                  className="flex-1 py-2.5 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 py-2.5 rounded-lg font-medium text-white bg-red-600 hover:bg-red-700 transition-colors shadow-md"
                >
                  Yes, Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}