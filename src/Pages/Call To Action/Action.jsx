import React from "react";
import facilitiesImg from "../../assets/health/facilities-9.webp";
import FeatureCard from "../../Components/FeaturesCard/FeatureCard";
import { ShieldCheck, Clock, Users } from "lucide-react";
import AnimatedContent from "../../Components/ReactBits/AnimateContent/AnimatedContent";
import SplitText from "../../Components/ReactBits/SplitText/SplitText";

// 1. Content object (no changes)
const content = {
  headline: "Excellence in Medical Care, Every Day",
  description:
    "Axamine empowers doctors with real-time, AI-driven diagnostic precision. It streamlines workflows, reducing errors and saving critical time. With seamless integration and predictive insights, care becomes smarter. Every day, Axamine ensures faster, safer, and more accurate treatment decisions.",
  cta: {
    text: "Book an Appointment",
    href: "appointment.html",
  },
  image: {
    src: facilitiesImg,
    alt: "Medical Excellence",
  },
  features: [
    {
      title: "Advanced Technology",
      icon: <ShieldCheck size={24} />,
      content:
        "Axamine leverages next-gen AI to deliver fast, accurate medical diagnoses. Its intelligent system evolves with data, enhancing care with every use.",
    },
    {
      title: "24/7 Availability",
      icon: <Clock size={24} />,
      content:
        "Axamine provides uninterrupted diagnostic support anytime, anywhere. Ensuring timely care and critical insights around the clock.",
    },
    {
      title: "Expert Team",
      icon: <Users size={24} />,
      content:
        "Built by medical and AI experts committed to precision and innovation. Our team ensures Axamine stays ahead in delivering trusted healthcare solutions.",
    },
  ],
};

function Action() {
  // 2. Common animation props (no changes)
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
    <section id="call-to-action" className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Top Section: Content + Image */}
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-16">
          {/* Left Column (Content) */}
          <div className="w-full lg:w-1/2">
            <div className="content-wrapper text-center lg:text-left">
              {/* 3. Headline animated with SplitText */}
              {/* FIX 1: Added overflow-hidden to prevent clipping */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 overflow-hidden">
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
              </h1>
              {/* 4. Content blocks animated & staggered (no changes) */}
              <AnimatedContent {...commonAnimationProps} delay={0.2}>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {content.description}
                </p>
              </AnimatedContent>

              <AnimatedContent {...commonAnimationProps} delay={0.3}>
                <div className="cta-wrapper">
                  <a
                    href={content.cta.href}
                    className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                  >
                    {content.cta.text}
                  </a>
                </div>
              </AnimatedContent>
            </div>
          </div>

          {/* Right Column (Image) */}
          {/* 5. Image animated (from right) */}
          <AnimatedContent
            {...commonAnimationProps}
            // FIX 2: Removed direction="horizontal" to use vertical animation
            delay={0.2}
          >
            <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
              <div className="image-container">
                <img
                  src={content.image.src}
                  alt={content.image.alt}
                  className="w-full h-auto rounded-xl shadow-2xl object-cover"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>

        {/* Bottom Section (Features) */}
        <div className="features-section mt-16 lg:mt-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 6. Feature cards mapped and staggered (no changes) */}
            {content.features.map((feature, index) => (
              <AnimatedContent
                key={feature.title}
                {...commonAnimationProps}
                delay={0.4 + index * 0.1} // Stagger
              >
                <FeatureCard
                  title={feature.title}
                  icon={feature.icon}
                  content={feature.content}
                />
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Action;
