import React from "react";
import ServiceCard from "../../Components/ServiceCard/ServiceCard";
import nullImg from "../../assets/null.png";
import consultationImg from "../../assets/health/consultation-4.webp";
import { HeartPulse, Pill, Bandage, ArrowRight } from "lucide-react";

function Services() {
  return (
    <section id="featured-services" className="bg-white py-16 md:py-24">
      {/* Section Title */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Featured Services
        </h2>
        <p className="text-lg text-gray-600 mt-2 max-w-3xl mx-auto">
          AI-Powered Diagnosis – Delivers fast and precise diagnostic results
          using advanced machine learning algorithms.
        </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Content: 2/3 column + 1/3 column */}
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
          {/* Left Column (Main Card) */}
          <div className="w-full lg:w-2/3 flex-shrink-0">
            <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
              <div className="service-image-wrapper relative w-full">
                <img
                  src={consultationImg}
                  alt="Premier Healthcare Services"
                  className="w-full h-64 md:h-80 object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-blue-700 font-semibold px-4 py-2 rounded-full shadow-md">
                    <HeartPulse size={18} />
                    <span>Emergency Care</span>
                  </div>
                </div>
              </div>
              <div className="service-details p-6 md:p-8 flex-grow flex flex-col">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Comprehensive Healthcare Excellence
                </h2>
                <p className="text-base text-gray-600 leading-relaxed mb-6 flex-grow">
                  Axamine improves diagnostic workflows, saving healthcare
                  workers considerable time and ensuring patients receive timely
                  interventions. This efficiency and precision immediately
                  contribute to better patient care and results, making Axamine
                  an indispensable tool in healthcare settings.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 self-start bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                >
                  Explore Our Services
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Sidebar Items) */}
          <div className="w-full lg:w-1/3 flex-shrink-0">
            <div className="services-sidebar flex flex-col gap-6">
              {/* Sidebar Item 1 */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Pill size={24} />
                </div>
                <div className="service-info flex-grow">
                  <h4 className="text-lg font-bold text-gray-900">
                    Expert Guidance
                  </h4>
                  <p className="text-sm text-gray-600">
                    Professional medical AI assistance
                  </p>
                </div>
              </div>

              {/* Sidebar Item 2 */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bandage size={24} />
                </div>
                <div className="service-info flex-grow">
                  <h4 className="text-lg font-bold text-gray-900">
                    AI Feedback on Diagnosis
                  </h4>
                  <p className="text-sm text-gray-600">
                    Intelligent diagnostic support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Specialties Grid */}
        <div className="mt-16 lg:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title={"Expert Care"}
              img={nullImg}
              alt={"Maternal Care"}
            />
            <ServiceCard
              title={"Talk with AI for Diagnosis"}
              img={nullImg}
              alt={"Vaccination"}
            />
            <ServiceCard
              title={"Emergency Care"}
              img={nullImg}
              alt={"Emergency Care"}
            />
            <ServiceCard
              title={"Advanced Technology"}
              img={nullImg}
              alt={"Advanced Technology"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
