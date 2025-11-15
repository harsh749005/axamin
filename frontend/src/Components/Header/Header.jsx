import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../utils/authHelpers";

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
      { icon: <Twitter size={18} />, href: "#" },
      { icon: <Facebook size={18} />, href: "#" },
      { icon: <Instagram size={18} />, href: "#" },
      { icon: <Linkedin size={18} />, href: "#" },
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

  // --- STATE ---
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // --- REFS ---
  const profileRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // --- HANDLERS ---
  const handleLogout = async () => {
    // await logout();
    setIsLoggedIn(false);
    setIsProfileOpen(false);
    // navigate("/signin");
  };

  const handleLogin = () => {
    navigate("/signin");
  };

  const handleNavigate = (path, requiresAuth = false) => {
    if (requiresAuth && !isLoggedIn) {
      alert("Please login to access this page.");
    } else {
      navigate(path);
    }
    setIsMobileMenuOpen(false);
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
              <a href={`mailto:${content.topBar.email}`}>
                {content.topBar.email}
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              {content.topBar.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="hover:opacity-80 transition-opacity"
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
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-20 ${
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
            <span className="text-xl sm:text-2xl font-bold text-black">
              {content.logo.text}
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
              {isLoggedIn ? (
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="w-10 h-10 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#155dfc]"
                  >
                    <img
                      src={content.auth.userAvatar}
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-20">
                      <div className="py-1">
                        {content.auth.profileLinks.map((link) => (
                          <a
                            key={link.text}
                            href={link.href}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          >
                            {link.icon} {link.text}
                          </a>
                        ))}
                        <button
                          onClick={handleLogout}
                          className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut size={16} /> {content.auth.logoutText}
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
              >
                <Menu size={28} />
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
                    {content.auth.profileLinks.map((link) => (
                      <a
                        key={link.text}
                        href={link.href}
                        className={`${mobileLinkStyle} flex items-center gap-3`}
                      >
                        {link.icon} {link.text}
                      </a>
                    ))}
                    <a
                      onClick={handleLogout}
                      className={`${mobileLinkStyle} flex items-center gap-3 text-red-600 cursor-pointer`}
                    >
                      <LogOut size={20} /> {content.auth.logoutText}
                    </a>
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
