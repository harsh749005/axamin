import { useRef, useState, useEffect } from "react"; // Import useEffect
import { Eye, EyeOff, Mail, Lock, Shield, Clock, Star } from "lucide-react";
import Header from "../Components/Header/Header";

import { authenticateWithGoogle } from "../utils/authHelpers";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";

import { gsap } from "gsap"; // Import GSAP
import axios from "axios";
import { getAccessToken } from "../utils/getAccessToken";


const GoogleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height="24"
    width="24"
    viewBox="0 0 640 640"
  >
    <path d="M564 325.8C564 467.3 467.1 568 324 568C186.8 568 76 457.2 76 320C76 182.8 186.8 72 324 72C390.8 72 447 96.5 490.3 136.9L422.8 201.8C334.5 116.6 170.3 180.6 170.3 320C170.3 406.5 239.4 476.6 324 476.6C422.2 476.6 459 406.2 464.8 369.7L324 369.7L324 284.4L560.1 284.4C562.4 297.1 564 309.3 564 325.8z" />
  </svg>
);

export default function SignIn() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Refs for animations
  const formSectionRef = useRef(null);
  const featureSectionRef = useRef(null);
  const pageLogoRef = useRef(null); // Ref for the logo inside the form

  // Animation useEffect
  useEffect(() => {
    // Initial state: hide elements
    gsap.set([formSectionRef.current, featureSectionRef.current], {
      autoAlpha: 0,
      y: 50,
    });
    gsap.set(pageLogoRef.current, { autoAlpha: 0, scale: 0.8 });

    const tl = gsap.timeline({
      defaults: { ease: "power3.out", duration: 0.8 },
    });

    tl.to(pageLogoRef.current, { autoAlpha: 1, scale: 1, duration: 0.6 })
      .to(formSectionRef.current, { autoAlpha: 1, y: 0 }, "-=0.4") // Stagger with logo
      .to(featureSectionRef.current, { autoAlpha: 1, y: 0 }, "-=0.5"); // Stagger with form
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    try {
      setError("");
      // Sign in with email/password using Firebase
      const email = emailRef.current.value;
      const password = passwordRef.current.value;
      
      if (!email || !password) {
        setError("Please enter both email and password");
        setIsLoading(false);
        return;
      }
      
      const result = await signInWithEmailAndPassword(auth, email, password);
      const firebaseToken = await result.user.getIdToken();
      const token =  await getAccessToken(firebaseToken);
      localStorage.setItem("token", token);
      navigate("/");
      if (import.meta.env.MODE !== "production") {
        console.log("Login successful!");
      }
    } catch (err) {
      setError(err?.message || "Login failed. Please try again.");
      if (import.meta.env.MODE !== "production") {
        console.error("Login error: ", err);
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function signUp(e) {
    e.preventDefault();
    try {
      setError("");
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/signup");
    } catch (err) {
      setError(err.message || "Failed to Load SignUp Page. Please Try again");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setIsLoading(true);
    try {
      setError("");
      const result = await authenticateWithGoogle();
      const firebaseToken = await result.user.getIdToken();
      // console.log("i got firebaseToken",firebaseToken)
      const token =  await getAccessToken(firebaseToken);
      // console.log("i got token",token)
      localStorage.setItem("token", token);
      const API_BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3001" : import.meta.env.VITE_BACKEND_URL;
      const { data } = await axios.get(`${API_BASE_URL}/api/get-user?email=${result.user.email}`);
      if (data.exists) {
        // setError("This account already exists. Redirecting to sign in...");
        setTimeout(() => {
          navigate("/");
        }, 2000);
        return;
      } 
      else {
        setError(`Account with ${result.user.email} does not exists. Redirecting to sign up...`);
        setTimeout(() => {
          navigate("/signup");
        }, 2000);
      }
    } catch (err) {
      setError("Failed to sign in with Google. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4 pt-20 sm:pt-28 pb-8 sm:pb-12">
      {/* The Header component will not animate itself, as per our previous discussion */}
      <Header variant="logoOnly" />
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 ">
        <div className="absolute top-20 left-20 w-32 h-32 sm:w-64 sm:h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 sm:w-96 sm:h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
        {/* Left Side - Login Form */}
        <div
          ref={formSectionRef} // Add ref for animation
          className="relative z-10 bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl p-6 sm:p-8 lg:p-12 border border-white/20"
        >
          {/* Logo and Header */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Sign in to access an AI-powered diagnostic platform
            </h2>
          </div>

          {/* Login Form */}
          <div className="space-y-4 sm:space-y-6">
            {error && (
              <div className="p-3 sm:p-4 bg-red-50 border-l-4 border-red-500 rounded-lg" role="alert" aria-live="polite">
                <div className="text-red-700 text-sm font-medium">{error}</div>
              </div>
            )}

            {/* Email Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  ref={emailRef}
                  type="email"
                  placeholder="doctor@hospital.com"
                  required
                  className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  ref={passwordRef}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 sm:pl-12 pr-12 py-3 sm:py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-xs sm:text-sm text-gray-600">Remember me</span>
              </label>
              <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              aria-busy={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center" role="status">
                  <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-2 border-white border-t-transparent mr-3" aria-hidden="true"></div>
                  <span className="text-sm sm:text-base">Signing In...</span>
                </div>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">OR</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={isLoading}
              className="w-full flex items-center justify-center bg-white text-gray-700 py-3 sm:py-3 px-4 sm:px-6 rounded-xl font-semibold text-base sm:text-lg border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform gap-2 hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              aria-busy={isLoading}
            >
              <GoogleIcon />
              Sign In with Google
            </button>
            {/* Sign Up Link */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                Don't have an account?{" "}
                <button
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  onClick={signUp}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Feature Showcase */}
        <div
          ref={featureSectionRef} // Add ref for animation
          className="relative z-10 text-center lg:text-left"
        >
          <div className="mb-6 sm:mb-8">
            <h3 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Excellence in <span className="text-blue-600">Healthcare</span>{" "}
              With{" "}
              <span className="text-gray-700">AI-integrated Diagnostic</span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-lg leading-relaxed">
              Axamine revolutionizes healthcare by empowering professionals to
              make precise diagnoses efficiently. Access your AI-powered
              diagnostic tools and patient data.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-blue-600 mb-1">
                15,000+
              </div>
              <div className="text-gray-600 text-xs sm:text-sm font-medium">
                Patients Served
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-blue-600 mb-1">25+</div>
              <div className="text-gray-600 text-xs sm:text-sm font-medium">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-3xl font-bold text-blue-600 mb-1">50+</div>
              <div className="text-gray-600 text-xs sm:text-sm font-medium">
                Medical Specialists
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">Accredited</div>
                <div className="text-gray-600 text-xs sm:text-sm">
                  Certified diagnostic platform
                </div>
              </div>
            </div>

            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">
                  24/7 Emergency
                </div>
                <div className="text-gray-600 text-xs sm:text-sm">
                  Always available when needed
                </div>
              </div>
            </div>

            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-white/30">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 sm:mr-4">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">4.9/5 Rating</div>
                <div className="text-gray-600 text-xs sm:text-sm">
                  Trusted by healthcare professionals
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/30">
            <div className="text-center mb-3 sm:mb-4">
              <div className="text-lg sm:text-2xl font-bold text-gray-900 mb-2">
                Trusted by Healthcare Professionals Worldwide
              </div>
              <div className="flex justify-center items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current"
                  />
                ))}
                <span className="text-gray-600 ml-2 font-medium text-sm sm:text-base">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
