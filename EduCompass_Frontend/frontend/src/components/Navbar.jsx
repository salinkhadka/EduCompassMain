import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // 1. Import useLocation
import { ChevronDown, User, LogOut, Settings } from "lucide-react";
import { AuthContext } from "../auth/AuthProvider";
import userProfilePlaceholder from "../assets/iconpro.avif";
import Logo from "../assets/Logo1.png";

const NAVY = "#1a3a52";
const GOLD = "#d4af37";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation(); // 2. Get current location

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

  // ✅ Logout handler
  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  // ✅ 3. Define links array to avoid repetition and easily apply active logic
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Universities", path: "/universities" },
    { name: "Scholarships", path: "/scholarships" },
    { name: "Courses", path: "/courses" },
    { name: "Compare", path: "/compare" },
    // { name: "FAQ", path: "/faq" },
  ];

  return (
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

        {/* Nav Links (Refactored for Active State) */}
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
                  // Only revert to white if the tab is NOT active
                  if (!isActive) e.target.style.color = 'white';
                }}
              >
                {link.name}
                
                {/* Optional: Add a bottom border line for the active tab */}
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
                    onClick={handleLogout}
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
  );
}