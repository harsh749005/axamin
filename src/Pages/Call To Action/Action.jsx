import React from "react";
import facilitiesImg from "../../assets/health/facilities-9.webp";
import FeatureCard from "../../Components/FeaturesCard/FeatureCard"; // Assuming this path is correct
import { ShieldCheck, Clock, Users } from "lucide-react"; // Import Lucide icons

function Action() {
  return (
    <section id="call-to-action" className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Top Section: Content + Image */}
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-16">
          {/* Left Column (Content) */}
          <div className="w-full lg:w-1/2">
            <div className="content-wrapper text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Excellence in Medical Care, Every Day
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Axamine empowers doctors with real-time, AI-driven diagnostic
                precision. It streamlines workflows, reducing errors and saving
                critical time. With seamless integration and predictive
                insights, care becomes smarter. Every day, Axamine ensures
                faster, safer, and more accurate treatment decisions.
              </p>
              <div className="cta-wrapper">
                <a
                  href="appointment.html"
                  className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                >
                  Book an Appointment
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Image) */}
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
            <div className="image-container">
              <img
                src={facilitiesImg}
                alt="Medical Excellence"
                className="w-full h-auto rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section (Features) */}
        <div className="features-section mt-16 lg:mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              title="Advanced Technology"
              icon={<ShieldCheck size={24} />}
              content="Axamine leverages next-gen AI to deliver fast, accurate medical diagnoses. Its intelligent system evolves with data, enhancing care with every use."
            />
            <FeatureCard
              title="24/7 Availability"
              icon={<Clock size={24} />}
              content="Axamine provides uninterrupted diagnostic support anytime, anywhere. Ensuring timely care and critical insights around the clock."
            />
            <FeatureCard
              title="Expert Team"
              icon={<Users size={24} />}
              content="Built by medical and AI experts committed to precision and innovation. Our team ensures Axamine stays ahead in delivering trusted healthcare solutions."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Action;
