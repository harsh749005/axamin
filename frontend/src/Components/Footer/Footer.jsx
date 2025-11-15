import React from "react";
import FooLinks from "./FooLinks";
import { MapPin, Mail } from "lucide-react"; // Import Lucide icons

function Footer() {
  return (
    // Main footer container: dark background, light text, padding
    <footer
      id="footer"
      className="bg-gray-900 text-gray-300 relative py-16 md:py-24"
    >
      {/* Top section wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="footer-main">
          <div className="flex flex-wrap -mx-4">
            {/* Left Column: Brand & Contact */}
            <div className="w-full lg:w-5/12 px-4 mb-12 lg:mb-0">
              <div className="brand-section">
                <a href="index.html" className="flex items-center mb-4">
                  <span className="text-3xl font-bold text-white">
                    Axamine AI
                  </span>
                </a>
                <p className="text-gray-400 leading-relaxed">
                  Axamine AI is an advanced diagnostic system that
                  revolutionizes healthcare by combining artificial intelligence
                  with clinical expertise. It processes complex medical data in
                  real time, enabling faster and more accurate diagnoses while
                  minimizing human error.{" "}
                </p>
                <div className="contact-info mt-6 space-y-3">
                  <div className="contact-item flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="text-blue-500 mt-1 flex-shrink-0"
                    />
                    <span className="text-gray-400">
                      123 Creative Boulevard, Design District, NY 10012
                    </span>
                  </div>
                  <div className="contact-item flex items-start gap-3">
                    <Mail
                      size={18}
                      className="text-blue-500 mt-1 flex-shrink-0"
                    />
                    <a
                      href="mailto:axamineai@gmail.com"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      axamineai@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Links */}
            <div className="w-full lg:w-7/12 px-4">
              <div className="footer-nav-wrapper">
                <div className="flex flex-wrap -mx-4">
                  <FooLinks
                    title="Studio"
                    l1="Our Journey"
                    l2="Core Features"
                    l3="Terms & Conditions"
                    l4="Expert Consultation"
                    l5="Recognitions & Awards"
                    href1="#"
                    href2="#"
                    href3="#"
                    href4="#"
                    href5="#"
                  />
                  <FooLinks
                    title="Services"
                    l1="About Axamine"
                    l2="AI Diagnostic Features"
                    l3="Healthcare Solutions"
                    l4="Research & Innovation"
                    l5="Contact & Support"
                    href1="#"
                    href2="#"
                    href3="#"
                    href4="#"
                    href5="#"
                  />
                  <FooLinks
                    title="Resources"
                    l1="Patient Resources"
                    l2="For Clinicians"
                    l3="Technology Overview"
                    l4="Security & Compliance"
                    l5="Request a Demo"
                    href1="#"
                    href2="#"
                    href3="#"
                    href4="#"
                    href5="#"
                  />
                  <FooLinks
                    title="Connect"
                    l1="Request a Demo"
                    l2="Book a Consultation"
                    l3="Subscribe to Updates"
                    l4="Follow Us"
                    l5="Become a Partner"
                    href1="#"
                    href2="#"
                    href3="#"
                    href4="#"
                    href5="#"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section (Copyright & Legal) */}
      <div className="footer-bottom border-t border-gray-700 mt-16 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bottom-content">
            <div className="flex flex-wrap items-center -mx-4">
              {/* Copyright */}
              <div className="w-full lg:w-1/2 px-4 mb-4 lg:mb-0">
                <div className="copyright text-center lg:text-left">
                  <p className="text-gray-400">
                    ©{" "}
                    <span className="font-semibold text-white">Axamine AI</span>
                    . All rights reserved.
                  </p>
                </div>
              </div>

              {/* Legal Links */}
              <div className="w-full lg:w-1/2 px-4">
                <div className="legal-links flex justify-center lg:justify-end gap-6">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Cookie Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
