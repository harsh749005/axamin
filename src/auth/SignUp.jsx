import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Stethoscope,
  Shield,
  Clock,
  Star,
  Building,
  Phone,
} from "lucide-react";
import { signup } from "../utils/authHelpers";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    hospital: "",
    phone: "",
  });
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validForm = () => {
    if (!formData.fullName) {
      setError("Full name is required");
      return false;
    } else if (!formData.email) {
      setError("Email is required");
      return false;
    } else if (!validateEmail(formData.email)) {
      setError("Please enter a valid email");
      return false;
    } else if (!formData.password) {
      setError("Password is required");
      return false;
    } else if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return false;
    } else if (!formData.hospital) {
      setError("Hospital/Clinic name is required");
      return false;
    }
    setError("");
    return true;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validForm()) return;

    setIsLoading(true);
    try {
      setError("");
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await signup(formData.email, formData.password);
      navigate("/signin");
      console.log("Signup successful!", formData);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const signin = async (e) => {
    e.preventDefault();
    // setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      navigate("/signin");
    } catch (err) {
      setError(
        err.message || "Unable to load the signin page. Please try again later."
      );
    } finally {
      // setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Feature Showcase */}
        <div className="relative z-10 text-center lg:text-left order-2 lg:order-1">
          <div className="mb-8">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Join <span className="text-blue-600">Healthcare</span>{" "}
              Professionals Using{" "}
              <span className="text-gray-700">AI-powered Diagnostics</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Register to access Axamine's revolutionary AI diagnostic platform
              and join thousands of medical professionals improving patient
              outcomes worldwide.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">
                15,000+
              </div>
              <div className="text-gray-600 text-sm font-medium">
                Healthcare Professionals
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
              <div className="text-gray-600 text-sm font-medium">
                Hospitals & Clinics
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">25+</div>
              <div className="text-gray-600 text-sm font-medium">Countries</div>
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-white/30">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  HIPAA Compliant
                </div>
                <div className="text-gray-600 text-sm">
                  Secure & encrypted patient data
                </div>
              </div>
            </div>

            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-white/30">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  Instant Results
                </div>
                <div className="text-gray-600 text-sm">
                  AI-powered diagnostic analysis
                </div>
              </div>
            </div>

            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-white/30">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <Star className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Award Winning</div>
                <div className="text-gray-600 text-sm">
                  Recognized by medical institutions
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
            <div className="flex items-center space-x-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <blockquote className="text-gray-700 italic mb-4">
              "Axamine has transformed our diagnostic workflow. The AI insights
              help us make more accurate diagnoses faster than ever before."
            </blockquote>
            <div className="text-sm">
              <div className="font-semibold text-gray-900">
                Dr. Sarah Johnson
              </div>
              <div className="text-gray-600">
                Chief of Radiology, City General Hospital
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="relative z-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 lg:p-12 border border-white/20 order-1 lg:order-2">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl mb-6 shadow-lg">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Join Axamine AI
            </h1>
            <p className="text-gray-600 text-lg">
              Create your account to start using AI-powered diagnostics
            </p>
          </div>

          {/* Signup Form */}
          <div className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                <div className="text-red-700 text-sm font-medium">{error}</div>
              </div>
            )}

            {/* Full Name Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  name="fullName"
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Dr. John Smith"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  name="email"
                  onChange={handleInputChange}
                  type="email"
                  placeholder="doctor@hospital.com"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Hospital/Clinic Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Hospital/Clinic Name *
              </label>
              <div className="relative">
                <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  name="hospital"
                  onChange={handleInputChange}
                  type="text"
                  placeholder="City General Hospital"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Phone Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  name="phone"
                  onChange={handleInputChange}
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  name="password"
                  onChange={handleInputChange}
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  required
                  className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Password must be at least 8 characters long
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                required
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1 mr-3"
              />
              <div className="text-sm text-gray-600">
                I agree to the{" "}
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button className="text-blue-600 hover:text-blue-700 font-medium">
                  Privacy Policy
                </button>
              </div>
            </div>

            {/* Signup Button */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                  Creating Account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Login Link */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-gray-600">
                Already have an account?{" "}
                <button
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  onClick={signin}
                  disabled={isLoading}
                >
                  Sign in here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
