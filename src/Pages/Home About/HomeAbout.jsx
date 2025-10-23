import React from "react";
import HomeAboutPic from "../../assets/health/facilities-9.webp";
import CountUp from "../../Components/ReactBits/Count/CountUp";
import { HeartPulse } from "lucide-react"; // Changed from react-icons

function HomeAbout() {
  return (
    <section id="home-about" className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Mobile Layout: Image First, Content Second */}
        <div className="md:hidden">
          {/* Mobile Image */}
          <div className="w-full mb-12">
            <div className="relative">
              <div className="main-image">
                <img
                  src={HomeAboutPic}
                  alt="Modern medical facility"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              </div>
              {/* Floating Card: 24/7 Care */}
              <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-xl flex items-center gap-3 w-60">
                <div className="icon bg-blue-100 text-blue-600 p-2 rounded-full flex-shrink-0">
                  <HeartPulse size={20} />
                </div>
                <div className="card-text">
                  <h4 className="font-bold text-sm text-gray-800">
                    24/7 Emergency Care
                  </h4>
                  <p className="text-xs text-gray-600">
                    Always here when you need us
                  </p>
                </div>
              </div>
              {/* Floating Card: Experience */}
              <div className="absolute bottom-4 left-4 bg-blue-600 text-white p-3 rounded-lg shadow-xl text-center">
                <span className="block text-3xl font-bold">5+</span>
                <span className="block text-xs font-medium">
                  Years of Trusted Care
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Content */}
          <div className="w-full">
            <div className="about-content">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                AI-integrated Diagnostic
              </h2>
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Axamine supports Language Models (LLMs) by making information
                more accessible to the general public. LLMs can explain medical
                terms, provide health-related advice, and answer medical
                questions for people looking for credible information. This
                accessibility increases health literacy in the general
                community, allowing people to make educated health decisions.
                Axamine‘s enhanced diagnostic capabilities for healthcare
                providers, together with LLMs‘ support for public health
                education, form a complete strategy to improving healthcare
                results and promoting overall wellbeing.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                <div className="stat-item">
                  <div className="text-3xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={15000}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Patients Served
                  </div>
                </div>
                <div className="stat-item">
                  <div className="text-3xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={25}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Years of Excellence
                  </div>
                </div>
                <div className="stat-item">
                  <div className="text-3xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={50}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Medical Specialists
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div>
                <a
                  href="about.html"
                  className="block text-center w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300"
                >
                  Learn More About Us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout: Side by Side */}
        <div className="hidden md:flex items-center gap-12 lg:gap-16 xl:gap-20">
          {/* Desktop Content - Left Side */}
          <div className="md:w-1/2">
            <div className="about-content">
              <h2 className="text-4xl xl:text-5xl font-bold text-gray-900 mb-6">
                AI-integrated Diagnostic
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Axamine supports Language Models (LLMs) by making information
                more accessible to the general public. LLMs can explain medical
                terms, provide health-related advice, and answer medical
                questions for people looking for credible information. This
                accessibility increases health literacy in the general
                community, allowing people to make educated health decisions.
                Axamine‘s enhanced diagnostic capabilities for healthcare
                providers, together with LLMs‘ support for public health
                education, form a complete strategy to improving healthcare
                results and promoting overall wellbeing.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 mb-10 text-left">
                <div className="stat-item">
                  <div className="text-4xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={15000}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-base text-gray-500 mt-1">
                    Patients Served
                  </div>
                </div>
                <div className="stat-item">
                  <div className="text-4xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={25}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-base text-gray-500 mt-1">
                    Years of Excellence
                  </div>
                </div>
                <div className="stat-item">
                  <div className="text-4xl font-bold text-blue-600">
                    <CountUp
                      from={0}
                      to={50}
                      separator=","
                      direction="up"
                      duration={1}
                    />
                    +
                  </div>
                  <div className="text-base text-gray-500 mt-1">
                    Medical Specialists
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div>
                <a
                  href="about.html"
                  className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                >
                  Learn More About Us
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Image - Right Side */}
          <div className="md:w-1/2">
            <div className="relative">
              <div className="main-image">
                <img
                  src={HomeAboutPic}
                  alt="Modern medical facility"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              </div>
              {/* Floating Card: 24/7 Care */}
              <div className="absolute top-16 -right-8 bg-white p-4 rounded-lg shadow-xl flex items-center gap-4 w-72">
                <div className="icon bg-blue-100 text-blue-600 p-3 rounded-full flex-shrink-0">
                  <HeartPulse size={24} />
                </div>
                <div className="card-text">
                  <h4 className="font-bold text-lg text-gray-800">
                    24/7 Emergency Care
                  </h4>
                  <p className="text-sm text-gray-600">
                    Always here when you need us most
                  </p>
                </div>
              </div>
              {/* Floating Card: Experience */}
              <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-5 rounded-lg shadow-xl text-center">
                <span className="block text-5xl font-bold">5+</span>
                <span className="block text-sm font-medium">
                  Years of Trusted Care
                </span>
              </div>
              {/* Decorative Blobs */}
              <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute w-40 h-40 bg-blue-100/50 rounded-full -top-10 -left-10"></div>
                <div className="absolute w-32 h-32 bg-gray-200/50 rounded-full -bottom-10 -right-10"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAbout;
