import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
// Assuming you have these helpers and assets
import { logout } from "../../utils/authHelpers";

// Importing icons from lucide-react
import {
  Mail,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  ChevronDown,
  Menu,
  X,
  LogIn,
  LogOut,
  User,
} from "lucide-react";
import logo from "../../assets/logo.png";

const userAvatarUrl = "https://placehold.co/40x40/EFEFEF/333333?text=U";

export default function Header() {
  const navigate = useNavigate();

  // --- STATE MANAGEMENT ---
  // In a real app, this would come from an AuthContext or similar
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMorePagesOpen, setIsMorePagesOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // --- REFS FOR CLICK-OUTSIDE-TO-CLOSE ---
  const morePagesRef = useRef(null);
  const profileRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // --- NAVIGATION HANDLERS ---
  const handleLogout = async () => {
    await logout();
    setIsLoggedIn(false); // Update state
    setIsProfileOpen(false);
    // navigate("/signin");
  };

  const handleLogin = () => {
    navigate("/signin");
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  // --- EFFECT FOR CLICK-OUTSIDE-TO-CLOSE DROPDOWNS ---
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        morePagesRef.current &&
        !morePagesRef.current.contains(event.target)
      ) {
        setIsMorePagesOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      // Close mobile menu when clicking outside
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        isMobileMenuOpen
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // --- EFFECT TO PREVENT SCROLLING WHEN MOBILE MENU IS OPEN ---
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  // --- SUB-COMPONENTS FOR CLEANLINESS ---
  const NavLinks = ({ isMobile = false }) => (
    <>
      <a
        onClick={() => handleNavigate("/")}
        className={isMobile ? mobileLinkStyle : desktopLinkStyle}
      >
        Home
      </a>
      <a
        // onClick={() => handleNavigate("/about")}
        className={isMobile ? mobileLinkStyle : desktopLinkStyle}
      >
        About
      </a>
      <a
        onClick={() => {
          if (isLoggedIn) {
            handleNavigate("/chats");
          } else {
            alert("Please login to use the chat box.");
          }
        }}
        className={isMobile ? mobileLinkStyle : desktopLinkStyle}
      >
        Chat Box
      </a>
      <a
        // onClick={() => handleNavigate("/contact")}
        className={isMobile ? mobileLinkStyle : desktopLinkStyle}
      >
        Contact
      </a>
    </>
  );

  // --- STYLING CONSTANTS ---
  const desktopLinkStyle =
    "text-gray-600 hover:text-black font-medium transition-colors duration-300 cursor-pointer";
  const mobileLinkStyle =
    "block py-3 px-3 text-lg text-gray-700 font-medium rounded-md hover:bg-blue-50 transition-colors duration-300 cursor-pointer";
  const desktopDropdownStyle =
    "absolute left-0 mt-2 w-48 origin-top-left bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-20";
  const mobileDropdownStyle = "pl-4 mt-1 space-y-1";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700  text-white py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center text-sm gap-2">
            <Mail size={16} />
            <a
              href="mailto:axamineai@gmail.com"
              className="hover:underline hidden sm:inline" // Hides text on xs screens
            >
              axamineai@gmail.com
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="hover:opacity-80 transition-opacity">
              <Twitter size={18} />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <Facebook size={18} />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <Instagram size={18} />
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          {/* Logo */}
          <a href="/" className="flex items-center flex-shrink-0 gap-1.5">
            <img
              src={logo}
              alt="Axamine AI Logo"
              className="h-8 sm:h-9 w-auto" // Responsive logo size
            />
            <span className="text-xl sm:text-2xl font-bold text-black ">
              Axamine AI
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLinks />
          </nav>

          {/* Auth Section */}
          <div className="hidden lg:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-10 h-10 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#155dfc]"
                >
                  <img
                    src={userAvatarUrl}
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />
                </button>
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-20">
                    <div className="py-1">
                      <a
                        href="#"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <User size={16} /> My Profile
                      </a>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm  text-red-600 hover:bg-red-50"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300"
              >
                <LogIn size={16} /> Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 rounded-md text-[#155dfc] hover:bg-gray-100 focus:outline-none"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-[5px]  bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        ref={mobileMenuRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-80 bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl sm:rounded-l-2xl ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src={logo}
              alt="Axamine AI Logo"
              className="h-8 w-auto" // Kept small size for menu
            />
            <span className="text-xl font-bold text-black">Axamine AI</span>
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
          >
            <X size={28} />
          </button>
        </div>
        <nav className="p-4 flex flex-col h-[calc(100vh-65px)] overflow-y-auto">
          <NavLinks isMobile={true} />
          {/* Mobile Auth Buttons */}
          <div className="mt-auto pt-6 border-t">
            {isLoggedIn ? (
              <>
                <a
                  href="#"
                  className={`${mobileLinkStyle} flex items-center gap-3`}
                >
                  <User size={20} /> My Profile
                </a>
                <a
                  onClick={handleLogout}
                  className={`${mobileLinkStyle} flex items-center gap-3 text-red-600`}
                >
                  <LogOut size={20} /> Logout
                </a>
              </>
            ) : (
              <button
                onClick={handleLogin}
                className="w-full flex items-center justify-center gap-2 mb-4  px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800  text-white rounded-2xl font-semibold hover:bg-opacity-90 transition-colors duration-300"
              >
                <LogIn size={18} /> Login
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
