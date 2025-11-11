import React from "react";
import ServiceCard from "../../Components/ServiceCard/ServiceCard";
import nullImg from "../../assets/null.png";
import consultationImg from "../../assets/health/consultation-4.webp";
import { HeartPulse, Pill, Bandage, ArrowRight } from "lucide-react";
import AnimatedContent from "../../Components/ReactBits/AnimateContent/AnimatedContent";
import SplitText from "../../Components/ReactBits/SplitText/SplitText";

// 1. Content object for all static data
const content = {
  headline: "Featured Services",
  subHeadline:
    "AI-Powered Diagnosis – Delivers fast and precise diagnostic results using advanced machine learning algorithms.",
  mainCard: {
    image: consultationImg,
    alt: "Premier Healthcare Services",
    badgeIcon: <HeartPulse size={18} />,
    badgeText: "Emergency Care",
    title: "Comprehensive Healthcare Excellence",
    description:
      "Axamine improves diagnostic workflows, saving healthcare workers considerable time and ensuring patients receive timely interventions. This efficiency and precision immediately contribute to better patient care and results, making Axamine an indispensable tool in healthcare settings.",
    ctaText: "Explore Our Services",
    ctaIcon: <ArrowRight size={20} />,
    ctaLink: "#",
  },
  sidebarItems: [
    {
      icon: <Pill size={24} />,
      title: "Expert Guidance",
      subtitle: "Professional medical AI assistance",
    },
    {
      icon: <Bandage size={24} />,
      title: "AI Feedback on Diagnosis",
      subtitle: "Intelligent diagnostic support",
    },
  ],
  bottomGrid: [
    {
      title: "Expert Care",
      img: nullImg,
      alt: "Maternal Care",
    },
    {
      title: "Talk with AI for Diagnosis",
      img: nullImg,
      alt: "Vaccination",
    },
    {
      title: "Emergency Care",
      img: nullImg,
      alt: "Emergency Care",
    },
    {
      title: "Advanced Technology",
      img: nullImg,
      alt: "Advanced Technology",
    },
  ],
};

function Services() {
  // 2. Common animation props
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
    <section id="featured-services" className="bg-white py-16 md:py-24">
      {/* Section Title */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center mb-12 lg:mb-16">
        {/* 3. Headline animated with SplitText */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 overflow-hidden">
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
        {/* 4. Sub-headline animated */}
        <AnimatedContent {...commonAnimationProps} delay={0.2}>
          <p className="text-lg text-gray-600 mt-2 max-w-3xl mx-auto">
            {content.subHeadline}
          </p>
        </AnimatedContent>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Content: 2/3 column + 1/3 column */}
        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12">
          {/* Left Column (Main Card) - Animated */}
          {/* 5. Main card animated (from left) */}
          <AnimatedContent
            {...commonAnimationProps}
            direction="horizontal"
            reverse={true} // from left
            delay={0.3}
          >
            <div className="w-full lg:w-2/3 flex-shrink-0">
              <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
                <div className="service-image-wrapper relative w-full">
                  <img
                    src={content.mainCard.image}
                    alt={content.mainCard.alt}
                    className="w-full h-64 md:h-80 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm text-blue-700 font-semibold px-4 py-2 rounded-full shadow-md">
                      {content.mainCard.badgeIcon}
                      <span>{content.mainCard.badgeText}</span>
                    </div>
                  </div>
                </div>
                <div className="service-details p-6 md:p-8 flex-grow flex flex-col">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {content.mainCard.title}
                  </h2>
                  <p className="text-base text-gray-600 leading-relaxed mb-6 flex-grow">
                    {content.mainCard.description}
                  </p>
                  <a
                    href={content.mainCard.ctaLink}
                    className="inline-flex items-center gap-2 self-start bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                  >
                    {content.mainCard.ctaText}
                    {content.mainCard.ctaIcon}
                  </a>
                </div>
              </div>
            </div>
          </AnimatedContent>

          {/* Right Column (Sidebar Items) */}
          <div className="w-full lg:w-1/3 flex-shrink-0">
            <div className="services-sidebar flex flex-col gap-6">
              {/* 6. Sidebar items mapped and staggered */}
              {content.sidebarItems.map((item, index) => (
                <AnimatedContent
                  key={item.title}
                  {...commonAnimationProps}
                  delay={0.4 + index * 0.1}
                >
                  <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 flex items-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="service-info flex-grow">
                      <h4 className="text-lg font-bold text-gray-900">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-600">{item.subtitle}</p>
                    </div>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Specialties Grid */}
        <div className="mt-16 lg:mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 7. Bottom grid mapped and staggered */}
            {content.bottomGrid.map((card, index) => (
              <AnimatedContent
                key={card.title}
                {...commonAnimationProps}
                delay={0.3 + index * 0.1} // Stagger starts with main content
              >
                <ServiceCard title={card.title} img={card.img} alt={card.alt} />
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
