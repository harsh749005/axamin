import React from "react";
import FeatureCard from "../../Components/FeaturesCard/FeatureCard";
import depImg1 from "../../assets/health/cardiology-2.webp";
import depImg2 from "../../assets/health/neurology-4.webp";
import depImg3 from "../../assets/health/dermatology-4.webp";
import depImg4 from "../../assets/health/oncology-2.webp";
import depImg5 from "../../assets/health/orthopedics-4.webp";
import depImg6 from "../../assets/health/pediatrics-3.webp";
import {
  MessageCircle,
  Activity,
  Brain,
  Server,
  ShieldCheck,
  SearchCheck,
  HeartPulse,
} from "lucide-react"; // Import icons

function Department() {
  return (
    <section id="featured-departments" className="bg-gray-50 py-16 md:py-24">
      {/* Section Title */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Features of Our AI Diagnostic
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Discover our specialized areas of AI-powered healthcare.
        </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Responsive Grid:
          - 1 column on mobile
          - 2 columns on medium screens
          - 3 columns on large screens
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Image Card 1 */}
          <FeatureCard
            imgSrc={depImg1}
            subtitle="Specialized Care"
            title="Advanced Cardiology"
            content="AI analysis of cardiovascular data to detect anomalies earlier than ever."
            linkText="Explore Cardiology"
          />

          {/* Image Card 2 */}
          <FeatureCard
            imgSrc={depImg2}
            subtitle="Expert Care"
            title="Neurological Insights"
            content="Processing complex brain scans to support neurologists in diagnosis."
            linkText="Explore Neurology"
          />

          {/* Icon Card 1 */}
          <FeatureCard
            icon={<ShieldCheck size={24} />}
            title="Accuracy"
            content="AI systems analyze vast data to find patterns and anomalies not obvious to human clinicians."
          />

          {/* Icon Card 2 */}
          <FeatureCard
            icon={<Activity size={24} />}
            title="Efficiency"
            content="Process patient data and medical records much faster, reducing diagnosis time."
          />

          {/* Icon Card 3 */}
          <FeatureCard
            icon={<Server size={24} />}
            title="Scalability"
            content="Our systems can be deployed across different healthcare settings, from clinics to hospitals."
          />

          {/* Icon Card 4 */}
          <FeatureCard
            icon={<Brain size={24} />}
            title="Decision Support"
            content="Provide valuable support to clinicians by suggesting potential diagnoses based on data."
          />
        </div>

        {/* Emergency Banner (remains the same) */}
        <div className="mt-16 lg:mt-24">
          <div className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 lg:p-12 shadow-xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="lg:w-2/3 text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Emergency Services Available 24/7
                </h3>
                <p className="text-base lg:text-lg text-blue-100">
                  We promise to never leave you alone when you need AI
                  assistance the most.
                </p>
              </div>
              <div className="lg:w-1/3 flex lg:justify-end w-full">
                <a
                  href="/chats"
                  className="inline-flex items-center justify-center w-full lg:w-auto gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:-translate-y-0.5"
                >
                  <MessageCircle size={20} />
                  Start Chat Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Department;
