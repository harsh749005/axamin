import React from "react";
import FeatureCard from "../../Components/FeaturesCard/FeatureCard";
import AnimatedContent from "../../Components/ReactBits/AnimateContent/AnimatedContent";
import SplitText from "../../Components/ReactBits/SplitText/SplitText";

// Asset Imports
import depImg1 from "../../assets/health/cardiology-2.webp";
import depImg2 from "../../assets/health/neurology-4.webp";
import depImg3 from "../../assets/health/dermatology-4.webp";

import {
  MessageCircle,
  Activity,
  Brain,
  Server,
  ShieldCheck,
} from "lucide-react";

// 1. Create the content object
const content = {
  headline: "Features of Our AI Diagnostic",
  subHeadline: "Discover our specialized areas of AI-powered healthcare.",
  features: [
    {
      imgSrc: depImg1,
      subtitle: "Specialized Care",
      title: "Advanced Cardiology",
      content:
        "AI analysis of cardiovascular data to detect anomalies earlier than ever.",
      linkText: "Explore Cardiology",
    },
    {
      imgSrc: depImg2,
      subtitle: "Expert Care",
      title: "Neurological Insights",
      content:
        "Processing complex brain scans to support neurologists in diagnosis.",
      linkText: "Explore Neurology",
    },
    {
      imgSrc: depImg3,
      subtitle: "Advanced skin care",
      title: "Dermatological Insights",
      content: "Give briefly about the skin and about its insights.",
      linkText: "Explore Dermatology",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Accuracy",
      content:
        "AI systems analyze vast data to find patterns and anomalies not obvious to human clinicians.",
      linkText: "Learn More", // Explicitly added
    },
    {
      icon: <Activity size={24} />,
      title: "Efficiency",
      content:
        "Process patient data and medical records much faster, reducing diagnosis time.",
      linkText: "Learn More", // Explicitly added
    },
    // {
    //   icon: <Server size={24} />,
    //   title: "Scalability",
    //   content:
    //     "Our systems can be deployed across different healthcare settings, from clinics to hospitals.",
    //   linkText: "Learn More", // Explicitly added
    // },
    {
      icon: <Brain size={24} />,
      title: "Decision Support",
      content:
        "Provide valuable support to clinicians by suggesting potential diagnoses based on data.",
      linkText: "Learn More", // Explicitly added
    },
  ],
  banner: {
    headline: "Emergency Services Available 24/7",
    description:
      "We promise to never leave you alone when you need AI assistance the most.",
    buttonText: "Start Chat Now",
    buttonIcon: <MessageCircle size={20} />,
    buttonLink: "/chats",
  },
};

// 2. Create a reusable component for the Emergency Banner
const EmergencyBanner = ({ banner, animationDelay = 0 }) => {
  return (
    <AnimatedContent
      distance={100}
      direction="vertical"
      duration={0.6}
      ease="power3.out"
      initialOpacity={0}
      animateOpacity
      threshold={0.1}
      delay={animationDelay}
    >
      <div className="mt-16 lg:mt-24">
        <div className="rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 lg:p-12 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="lg:w-2/3 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                {banner.headline}
              </h3>
              <p className="text-base lg:text-lg text-blue-100">
                {banner.description}
              </p>
            </div>
            <div className="lg:w-1/3 flex lg:justify-end w-full">
              <a
                href={banner.buttonLink}
                className="inline-flex items-center justify-center w-full lg:w-auto gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow-lg transition-transform transform hover:-translate-y-0.5"
              >
                {banner.buttonIcon}
                {banner.buttonText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
};

// 3. Refactor the main Department component
function Department() {
  const commonAnimationProps = {
    distance: 100,
    direction: "vertical",
    duration: 0.6,
    ease: "power3.out",
    initialOpacity: 0,
    animateOpacity: true,
    threshold: 0.1,
  };

  return (
    <section id="featured-departments" className="bg-gray-50 py-16 md:py-24">
      {/* Section Title (Animated) */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center mb-12 lg:mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 overflow-hidden">
          <SplitText
            text={content.headline}
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="lines"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
          />
        </h2>
        <AnimatedContent {...commonAnimationProps} delay={0.2}>
          <p className="text-lg text-gray-600 mt-2">{content.subHeadline}</p>
        </AnimatedContent>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Responsive Grid (Animated & Mapped) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              // 4. Stagger the animation for each card
              animationDelay={0.3 + index * 0.1}
            />
          ))}
        </div>

        {/* Emergency Banner (Animated) */}
        <EmergencyBanner
          banner={content.banner}
          animationDelay={0.3 + content.features.length * 0.1}
        />
      </div>
    </section>
  );
}

export default Department;
