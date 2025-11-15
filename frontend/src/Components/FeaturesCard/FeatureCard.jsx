import React from "react";
import { ArrowRight } from "lucide-react";
import AnimatedContent from "../ReactBits/AnimateContent/AnimatedContent"; // 1. Import AnimatedContent

/**
 * A universal card component that can display with an image background
 * or with an icon. It is now self-animating.
 *
 * PROPS:
 * - ... (all previous props)
 * - animationDelay?: number (Optional. Delay for the animation)
 */
function FeatureCard({
  title,
  content,
  imgSrc,
  subtitle,
  icon,
  linkText = "Learn More",
  animationDelay = 0, // 2. Add animationDelay prop
}) {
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

  // --- Variant 1: Image Background Card ---
  if (imgSrc) {
    return (
      // 3. Wrap the card in AnimatedContent
      <AnimatedContent {...commonAnimationProps} delay={animationDelay}>
        <div className="relative min-h-[450px] rounded-xl shadow-lg overflow-hidden group transition-all duration-300 ease-in-out hover:scale-105">
          {/* Background Image w/ Hover Zoom */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-in-out group-hover:scale-110"
            style={{ backgroundImage: `url(${imgSrc})` }}
          />
          {/* Darkening Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-300 group-hover:from-black/90" />

          {/* Content (on top) */}
          <div className="relative z-10 p-6 flex flex-col h-full min-h-[450px] text-white">
            {subtitle && (
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-200">
                {subtitle}
              </span>
            )}
            <h3 className="text-3xl font-bold mt-1">{title}</h3>

            <div className="mt-auto pt-4">
              <p className="text-gray-200 text-lg mb-4">{content}</p>
              <a
                href="#"
                className="font-semibold text-white hover:text-blue-300 transition-colors duration-200 flex items-center gap-1.5"
              >
                {linkText}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </AnimatedContent>
    );
  }

  // --- Variant 2: Icon Card ---
  return (
    // 3. Wrap the card in AnimatedContent
    <AnimatedContent {...commonAnimationProps} delay={animationDelay}>
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 flex flex-col h-full group transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1">
        {icon && (
          <div className="flex-shrink-0 mb-4">
            <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center">
              {icon}
            </div>
          </div>
        )}
        <div className="flex-grow">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
          <p className="text-base text-gray-600 leading-relaxed">{content}</p>
        </div>
        <div className="mt-auto pt-4">
          <a
            href="#"
            className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200 flex items-center gap-1.5"
          >
            {linkText}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </AnimatedContent>
  );
}

export default FeatureCard;
