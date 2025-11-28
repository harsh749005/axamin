import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../utils/authHelpers";
import { useAuth } from "../../contexts/AuthContext";
import UserProfileDropdown from "../UserProfileDropdown/UserProfileDropdown";

// Icons
import {
  Mail,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  X,
  LogIn,
  LogOut,
  User,
} from "lucide-react";
import logo from "../../assets/logo.png";

// Content object for all static text
const content = {
  topBar: {
    email: "axamineai@gmail.com",
    socials: [
      // { icon: <Twitter size={18} />, href: "#" },
      // { icon: <Facebook size={18} />, href: "#" },
      { icon: <Instagram size={18} />, href: "https://www.instagram.com/axamine.ai?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
      { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/company/axamine-ai/" },
    ],
  },
  logo: {
    src: logo,
    alt: "Axamine AI Logo",
    text: "Axamine AI",
  },
  navLinks: [
    { text: "Home", path: "/" },
    { text: "About", path: "/about" },
    { text: "Chat Box", path: "/chats", requiresAuth: true },
    { text: "Contact", path: "/contact" },
  ],
  auth: {
    loginText: "Login",
    userAvatar: "https://placehold.co/40x40/EFEFEF/333333?text=U",
    profileLinks: [{ text: "My Profile", icon: <User size={16} />, href: "#" }],
    logoutText: "Logout",
  },
};

// The component now accepts a 'variant' prop
export default function Header({ variant = "full" }) {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();

  // --- STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userPhotoUrl, setUserPhotoUrl] = useState(null);
  const [photoLoadError, setPhotoLoadError] = useState(false);

  // --- REFS ---
  const profileRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Update isLoggedIn based on currentUser and cache photo URL
  useEffect(() => {
    if (!currentUser) {
      setIsLoggedIn(false);
      setUserPhotoUrl(null);
      setPhotoLoadError(false);
      return;
    }

    setIsLoggedIn(true);

    // Use the photoURL directly from Firebase user object for Google sign-in
    if (currentUser.photoURL) {
      // For Google sign-in, use the photoURL directly
      setUserPhotoUrl(currentUser.photoURL);
      setPhotoLoadError(false);
      // Cache the Google photo URL
      localStorage.setItem(`user_photo_${currentUser.uid}`, currentUser.photoURL);
    } else {
      // Try to get photo from localStorage for other cases
      const cachedPhoto = localStorage.getItem(`user_photo_${currentUser.uid}`);
      if (cachedPhoto) {
        setUserPhotoUrl(cachedPhoto);
        setPhotoLoadError(false);
      } else {
        // No photo URL, will show email initial
        setUserPhotoUrl(null);
        setPhotoLoadError(false);
      }
    }
  }, [currentUser]);

  // --- HANDLERS ---
  const handleLogout = async () => {
    try {
      await logout();
      setIsLoggedIn(false);
      setIsProfileOpen(false);
      navigate("/signin");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleLogin = () => {
    navigate("/signin");
  };

  const handleNavigate = (path, requiresAuth = false) => {
    if (requiresAuth && !isLoggedIn) {
      alert("Please login to access this page.");
    } else {
      setIsMobileMenuOpen(false);
      
      // Handle smooth scroll for About and Contact on home page
      if (path === "/about") {
        // Scroll to HomeAbout section
        const aboutSection = document.getElementById("home-about");
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          navigate(path);
        }
      } else if (path === "/contact") {
        // Scroll to Footer section
        const footerSection = document.getElementById("footer");
        if (footerSection) {
          footerSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          navigate(path);
        }
      } else {
        navigate(path);
      }
    }
  };

  // --- EFFECTS ---

  // Click-outside-to-close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-button")
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Prevent body scroll
  useEffect(() => {
    // Only lock scroll if the full variant is active and menu is open
    if (variant === "full" && isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen, variant]);

  // --- STYLING CONSTANTS ---
  const desktopLinkStyle =
    "text-gray-600 hover:text-black font-medium transition-colors duration-300 cursor-pointer";
  const mobileLinkStyle =
    "block py-3 px-3 text-lg text-gray-700 font-medium rounded-md hover:bg-blue-50 transition-colors duration-300 cursor-pointer";

  // --- SUB-COMPONENTS ---
  const NavLinks = ({ isMobile = false }) => (
    <>
      {content.navLinks.map((link) => (
        <a
          key={link.text}
          onClick={() => handleNavigate(link.path, link.requiresAuth)}
          className={isMobile ? mobileLinkStyle : desktopLinkStyle}
        >
          {link.text}
        </a>
      ))}
    </>
  );

  // --- RENDER ---
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      {/* Top Bar - Only shows on 'full' variant */}
      {variant === "full" && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-1.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <div className="flex items-center text-sm gap-2">
              <Mail size={16} />
              <a href={`mailto:${content.topBar.email}`} className="truncate">
                {content.topBar.email}
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              {content.topBar.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="hover:opacity-80 transition-opacity"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <div className="bg-white">
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-16 sm:h-20 ${
            variant === "full" ? "justify-between" : "justify-center"
          }`}
        >
          {/* Logo - Always shows */}
          <a href="/" className="flex items-center flex-shrink-0 gap-1.5">
            <img
              src={content.logo.src}
              alt={content.logo.alt}
              className="h-8 sm:h-9 w-auto"
            />
            <span className="text-xl sm:text-2xl font-bold text-black hidden sm:block">
              {content.logo.text}
            </span>
            <span className="text-lg font-bold text-black block sm:hidden">
              Axamine
            </span>
          </a>

          {/* Desktop Navigation - Only shows on 'full' variant */}
          {variant === "full" && (
            <nav className="hidden lg:flex items-center gap-8">
              <NavLinks />
            </nav>
          )}

          {/* Auth Section - Only shows on 'full' variant */}
          {variant === "full" && (
            <div className="lg:flex items-center gap-4 hidden">
              {isLoggedIn && currentUser ? (
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="w-10 h-10 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#155dfc] bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold"
                    aria-label="User profile menu"
                    aria-haspopup="true"
                    aria-expanded={isProfileOpen}
                  >
                    {userPhotoUrl && !photoLoadError ? (
                      <>
                        {import.meta.env.MODE !== "production" && console.log("Rendering photo for:", currentUser.email, "URL:", userPhotoUrl)}
                        <img
                          src={userPhotoUrl}
                          alt="User Avatar"
                          className="w-full h-full object-cover"
                          onError={() => {
                            if (import.meta.env.MODE !== "production") {
                              console.log("Photo failed to load, showing fallback for:", currentUser.email);
                            }
                            setPhotoLoadError(true);
                          }}
                        />
                      </>
                    ) : (
                      <>
                        {import.meta.env.MODE !== "production" && console.log("Showing email initial for:", currentUser.email)}
                        <span className="text-sm font-bold">
                          {currentUser.email?.[0]?.toUpperCase() || "U"}
                        </span>
                      </>
                    )}
                  </button>
                  {isProfileOpen && (
                    <UserProfileDropdown
                      currentUser={currentUser}
                      userPhotoUrl={userPhotoUrl}
                      photoLoadError={photoLoadError}
                      onLogout={handleLogout}
                      onPhotoUpdate={(newPhotoUrl) => {
                        setUserPhotoUrl(newPhotoUrl);
                        setPhotoLoadError(false);
                      }}
                      userProfile={userProfile}
                    />
                  )}
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-md font-semibold hover:bg-opacity-90 transition-colors duration-300 text-sm sm:text-base"
                >
                  <LogIn size={16} /> {content.auth.loginText}
                </button>
              )}
            </div>
          )}

          {/* Mobile Menu Button - Only shows on 'full' variant */}
          {variant === "full" && (
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 rounded-md text-[#155dfc] hover:bg-gray-100 focus:outline-none mobile-menu-button"
                aria-label="Open mobile menu"
                aria-expanded={isMobileMenuOpen}
              >
                <Menu size={24} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu (Overlay and Panel) - Only shows on 'full' variant */}
      {variant === "full" && (
        <>
          {/* Mobile Menu Overlay */}
          {isMobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-[5px] z-40 lg:hidden"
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
                <img src={logo} alt={content.logo.alt} className="h-8 w-auto" />
                <span className="text-xl font-bold text-black">
                  {content.logo.text}
                </span>
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
                aria-label="Close mobile menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="p-4 flex flex-col h-[calc(100vh-65px)] overflow-y-auto">
              <NavLinks isMobile={true} />
              {/* Mobile Auth Buttons */}
              <div className="mt-auto pt-6 border-t">
                {isLoggedIn && currentUser ? (
                  <>
                    <div className="px-3 py-3 mb-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {userPhotoUrl && !photoLoadError ? (
                            <img
                              src={userPhotoUrl}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span>{currentUser.email?.[0]?.toUpperCase()}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-900 truncate">
                            {currentUser.displayName || "User"}
                          </div>
                          <div className="text-xs text-gray-600 truncate">
                            {currentUser.email}
                          </div>
                        </div>
                      </div>
                      <a
                        href="/profile"
                        className="block text-xs font-semibold text-blue-600 hover:text-blue-700"
                      >
                        View Profile →
                      </a>
                    </div>
                    <button
                      onClick={handleLogout}
                      className={`${mobileLinkStyle} w-full flex items-center gap-3 text-red-600 cursor-pointer`}
                    >
                      <LogIn size={20} /> Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center gap-2 mb-4 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl font-semibold hover:bg-opacity-90 transition-colors duration-300"
                  >
                    <LogIn size={18} /> {content.auth.loginText}
                  </button>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
