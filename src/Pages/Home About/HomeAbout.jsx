import React from "react";
import HomeAboutPic from "../../assets/health/facilities-9.webp";
import CountUp from "../../Components/ReactBits/Count/CountUp";
import { HeartPulse } from "lucide-react";
// import { Stats } from "../Hero/Hero"; // Removed, as this component has its own stat layout
import AnimatedContent from "../../Components/ReactBits/AnimateContent/AnimatedContent";
import SplitText from "../../Components/ReactBits/SplitText/SplitText"; // Added import

// 1. Content object created
const content = {
  headline: "AI-integrated Diagnostic",
  description:
    "Axamine supports Language Models (LLMs) by making information more accessible to the general public. LLMs can explain medical terms, provide health-related advice, and answer medical questions for people looking for credible information. This accessibility increases health literacy in the general community, allowing people to make educated health decisions. Axamine‘s enhanced diagnostic capabilities for healthcare providers, together with LLMs‘ support for public health education, form a complete strategy to improving healthcare results and promoting overall wellbeing.",
  stats: [
    { to: 15000, label: "Patients Served" },
    { to: 25, label: "Years of Excellence" },
    { to: 50, label: "Medical Specialists" },
  ],
  image: {
    src: HomeAboutPic,
    alt: "Modern medical facility",
  },
  floatingCard1: {
    icon: HeartPulse,
    title: "24/7 Emergency Care",
    subtitle: "Always here when you need us most", // Standardized subtitle
  },
  floatingCard2: {
    value: "5+",
    label: "Years of Trusted Care",
  },
  cta: {
    text: "Learn More About Us",
    href: "about.html",
  },
};

function HomeAbout() {
  // 2. Common animation props for staggering
  const commonAnimationProps = {
    distance: 100,
    direction: "vertical",
    reverse: false,
    duration: 0.6,
    ease: "power3.out",
    initialOpacity: 0,
    animateOpacity: true,
    scale: 1,
    threshold: 0.1,
  };

  return (
    <section id="home-about" className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Mobile Layout: Image First, Content Second */}
        <div className="md:hidden">
          {/* Mobile Content */}
          <div className="w-full">
            <div className="about-content">
              {/* 3. Headline animated with SplitText */}
              <h2 className="text-3xl font-bold text-gray-900 mb-4 overflow-hidden">
                <SplitText
                  text={content.headline}
                  className=""
                  delay={100}
                  duration={0.6}
                  ease="power3.out"
                  splitType="lines"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="left"
                />
              </h2>

              {/* 4. Content blocks animated & staggered */}
              <AnimatedContent {...commonAnimationProps} delay={0.3}>
                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                  {content.description}
                </p>
              </AnimatedContent>

              {/* Stats Grid */}
              <AnimatedContent {...commonAnimationProps} delay={0.4}>
                <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                  {content.stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                      <div className="text-3xl font-bold text-blue-600">
                        <CountUp
                          from={0}
                          to={stat.to}
                          separator=","
                          direction="up"
                          duration={1}
                        />
                        +
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedContent>

              {/* CTA Button */}
              <AnimatedContent {...commonAnimationProps} delay={0.5}>
                <div>
                  <a
                    href={content.cta.href}
                    className="block text-center w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300"
                  >
                    {content.cta.text}
                  </a>
                </div>
              </AnimatedContent>
            </div>
          </div>
          {/* Mobile Image */}
          {/* 5. Image block animated */}
          <AnimatedContent {...commonAnimationProps} delay={0.2}>
            <div className="w-full mt-6">
              <div className="relative">
                <div className="main-image">
                  <img
                    src={content.image.src}
                    alt={content.image.alt}
                    className="w-full h-auto rounded-xl shadow-2xl"
                  />
                </div>
                {/* Floating Card: 24/7 Care */}
                <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-xl flex items-center gap-3 w-60">
                  <div className="icon bg-blue-100 text-blue-600 p-2 rounded-full flex-shrink-0">
                    <content.floatingCard1.icon size={20} />
                  </div>
                  <div className="card-text">
                    <h4 className="font-bold text-sm text-gray-800">
                      {content.floatingCard1.title}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {content.floatingCard1.subtitle}
                    </p>
                  </div>
                </div>
                {/* Floating Card: Experience */}
                <div className="absolute bottom-4 left-4 bg-blue-600 text-white p-3 rounded-lg shadow-xl text-center">
                  <span className="block text-3xl font-bold">
                    {content.floatingCard2.value}
                  </span>
                  <span className="block text-xs font-medium">
                    {content.floatingCard2.label}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>

        {/* Desktop Layout: Side by Side */}
        <div className="hidden md:flex items-center gap-12 lg:gap-16 xl:gap-20">
          {/* Desktop Image - Left Side */}
          {/* 5. Image block animated (from left) */}
          <AnimatedContent
            {...commonAnimationProps}
            direction="horizontal"
            reverse={true} // Slide from left
            delay={0.2}
          >
            <div className="md:w-1/2">
              <div className="relative">
                <div className="main-image">
                  <img
                    src={content.image.src}
                    alt={content.image.alt}
                    className="w-full h-auto rounded-xl shadow-2xl"
                  />
                </div>
                {/* Floating Card: 24/7 Care */}
                <div className="absolute top-16 -right-8 bg-white p-4 rounded-lg shadow-xl flex items-center gap-4 w-72">
                  <div className="icon bg-blue-100 text-blue-600 p-3 rounded-full flex-shrink-0">
                    <content.floatingCard1.icon size={24} />
                  </div>
                  <div className="card-text">
                    <h4 className="font-bold text-lg text-gray-800">
                      {content.floatingCard1.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {content.floatingCard1.subtitle}
                    </p>
                  </div>
                </div>
                {/* Floating Card: Experience */}
                <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-5 rounded-lg shadow-xl text-center">
                  <span className="block text-5xl font-bold">
                    {content.floatingCard2.value}
                  </span>
                  <span className="block text-sm font-medium">
                    {content.floatingCard2.label}
                  </span>
                </div>
                {/* Decorative Blobs */}
                <div className="absolute inset-0 -z-10 pointer-events-none">
                  <div className="absolute w-40 h-40 bg-blue-100/50 rounded-full -top-10 -left-10"></div>
                  <div className="absolute w-32 h-32 bg-gray-200/50 rounded-full -bottom-10 -right-10"></div>
                </div>
              </div>
            </div>
          </AnimatedContent>
          {/* Desktop Content - Right Side */}
          <div className="md:w-1/2">
            <div className="about-content">
              {/* 3. Headline animated with SplitText */}
              <h2 className="text-4xl xl:text-5xl font-bold text-gray-900 mb-6 overflow-hidden">
                <SplitText
                  text={content.headline}
                  className=""
                  delay={100}
                  duration={0.6}
                  ease="power3.out"
                  splitType="lines"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="left"
                />
              </h2>

              {/* 4. Content blocks animated & staggered */}
              <AnimatedContent {...commonAnimationProps} delay={0.3}>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {content.description}
                </p>
              </AnimatedContent>

              {/* Stats Grid */}
              <AnimatedContent {...commonAnimationProps} delay={0.4}>
                <div className="grid grid-cols-3 gap-6 mb-10 text-left">
                  {content.stats.map((stat, index) => (
                    <div key={index} className="stat-item">
                      <div className="text-4xl font-bold text-blue-600">
                        <CountUp
                          from={0}
                          to={stat.to}
                          separator=","
                          direction="up"
                          duration={1}
                        />
                        +
                      </div>
                      <div className="text-base text-gray-500 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedContent>

              {/* CTA Button */}
              <AnimatedContent {...commonAnimationProps} delay={0.5}>
                <div>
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
        </div>
      </div>
    </section>
  );
}

export default HomeAbout;
