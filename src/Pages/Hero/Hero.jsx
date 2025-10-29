import { Calendar, PlayCircle, Star, ShieldCheck, Clock } from "lucide-react";
import staff7 from "../../assets/health/staff-7.webp";
import CountUp from "../../Components/ReactBits/Count/CountUp";
import SplitText from "../../Components/ReactBits/SplitText/SplitText";
function Hero() {
  return (
    
    <section id="hero" className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Mobile Layout: (Shows on screens < 768px) */}
        <div className="md:hidden">
          {/* Mobile Content */}
          <div className="w-full">
            <div className="hero-content">
              {/* Trust Badges */}
              <div className="trust-badges mb-6 flex flex-wrap gap-3">
                <div className="badge-item flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-sm font-semibold text-blue-700">
                  <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>Accredited</span>
                </div>
                <div className="badge-item flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-sm font-semibold text-blue-700">
                  <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span>24/7 Emergency</span>
                </div>
                <div className="badge-item flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-full text-sm font-semibold text-yellow-700">
                  <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                Excellence in <span className="text-blue-600">Healthcare</span>{" "}
                With AI-Integrated Diagnostic
              </h1>

              {/* Description */}
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Axamine, an AI-powered diagnostic system, revolutionizes
                healthcare by empowering professionals to make precise diagnoses
                efficiently. Its AI systems process complicated medical data
                quickly and accurately, decreasing errors and enhancing
                treatment decisions.
              </p>

              {/* Stats */}
              <div className="hero-stats mb-8 grid grid-cols-3 gap-4">
                <div className="stat-item text-center">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    <CountUp to={15} duration={1} />+
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Years Experience
                  </p>
                </div>
                <div className="stat-item text-center">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    <CountUp to={5000} duration={1} />+
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Patients Treated
                  </p>
                </div>
                <div className="stat-item text-center">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    <CountUp to={50} duration={1} />+
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Medical Experts
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="hero-actions flex flex-col gap-3">
                <a
                  href="appointment.html"
                  className="btn-primary block text-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
                >
                  Book Appointment
                </a>
                <a
                  href="#"
                  className="btn-outline flex items-center justify-center bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle size={20} className="mr-2 flex-shrink-0" />
                  <span>Watch Our Story</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Image */}
          <div className="w-full mt-8">
            <div className="hero-visual relative">
              <div className="main-image relative z-10">
                <img
                  src={staff7}
                  alt="Modern Healthcare Facility"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />

                {/* Floating Card 1: Appointment */}
                <div className="floating-card appointment-card absolute bottom-3 left-3 z-20 bg-white p-3 rounded-lg shadow-xl flex items-center gap-2 w-48">
                  <div className="card-icon bg-blue-100 text-blue-600 p-2 rounded-full flex-shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div className="card-content min-w-0">
                    <h6 className="font-bold text-gray-800 text-xs truncate">
                      Next Available
                    </h6>
                    <p className="text-xs text-gray-600">Today, 2:00 PM</p>
                    <small className="text-xs text-gray-500">CEO - Henil</small>
                  </div>
                </div>

                {/* Floating Card 2: Rating */}
                <div className="floating-card rating-card absolute top-3 right-3 z-20 bg-white p-3 rounded-lg shadow-xl w-32">
                  <div className="card-content ">
                    <p className="text-xs text-gray-500 mb-1">2.5K+ Reviews</p>
                    <div className="rating-stars flex text-yellow-500 mb-1 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-current" />
                      ))}
                    </div>
                    <h6 className="font-bold text-gray-800 text-lg">4.9/5</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout: Side by Side (Shows on screens >= 768px) */}
        <div className="hidden md:flex md:items-center md:gap-8 lg:gap-12 xl:gap-16">
          {/* Desktop Content - Left Side (50% width) */}
          <div className="md:w-1/2 md:flex-shrink-0">
            <div className="hero-content">
              {/* Trust Badges */}
              <div className="trust-badges mb-6 flex flex-wrap gap-3">
                <div className="badge-item flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-sm font-semibold text-blue-700">
                  <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>Accredited</span>
                </div>
                <div className="badge-item flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-2 rounded-full text-sm font-semibold text-blue-700">
                  <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span>24/7 Emergency</span>
                </div>
                <div className="badge-item flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-full text-sm font-semibold text-yellow-700">
                  <Star className="w-5 h-5 text-yellow-500 fill-current flex-shrink-0" />
                  <span>4.9/5 Rating</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-4xl xl:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                <SplitText
                  text="Excellence in" // <-- No leading/trailing space
                  tag="span"
                  delay={100}
                  duration={0.6}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                />{" "}
                {/* <-- ADD THIS LITERAL SPACE */}
                <SplitText
                  text="Healthcare" // <-- No leading/trailing space
                  tag="span"
                  delay={300}
                  duration={0.6}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  wordsClass="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent"
                />{" "}
                {/* <-- ADD THIS LITERAL SPACE */}
                <SplitText
                  text="With AI-Integrated Diagnostic" // <-- No leading/trailing space
                  tag="span"
                  delay={500}
                  duration={0.6}
                  ease="power3.out"
                  splitType="words"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                />
              </h1>
              {/* Description */}
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Axamine, an AI-powered diagnostic system, revolutionizes
                healthcare by empowering professionals to make precise diagnoses
                efficiently. Its AI systems process complicated medical data
                quickly and accurately, decreasing errors and enhancing
                treatment decisions.
              </p>

              {/* Stats */}
              <div className="hero-stats mb-10 flex gap-8 xl:gap-12">
                <div className="stat-item">
                  <h3 className="text-4xl font-bold text-gray-900">
                    <CountUp to={15} duration={1} />+
                  </h3>
                  <p className="text-gray-600 mt-1">Years Experience</p>
                </div>
                <div className="stat-item">
                  <h3 className="text-4xl font-bold text-gray-900">
                    <CountUp to={5000} duration={1} />+
                  </h3>
                  <p className="text-gray-600 mt-1">Patients Treated</p>
                </div>
                <div className="stat-item">
                  <h3 className="text-4xl font-bold text-gray-900">
                    <CountUp to={50} duration={1} />+
                  </h3>
                  <p className="text-gray-600 mt-1">Medical Experts</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="hero-actions flex gap-4">
                <a
                  href="appointment.html"
                  className="btn-primary inline-block text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-7 py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:-translate-y-0.5"
                >
                  Book Appointment
                </a>
                <a
                  href="#"
                  className="btn-outline inline-flex items-center justify-center bg-white text-gray-800 px-7 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle size={22} className="mr-2 flex-shrink-0" />
                  <span>Watch Our Story</span>
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Image - Right Side (50% width) */}
          <div className="md:w-1/2">
            <div className="hero-visual relative">
              <div className="main-image relative z-10">
                <img
                  src={staff7}
                  alt="Modern Healthcare Facility"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />

                {/* Floating Card 1: Appointment */}
                <div className="floating-card appointment-card absolute bottom-8 -left-8 z-20 bg-white p-4 rounded-lg shadow-xl flex items-center gap-3 w-60">
                  <div className="card-icon bg-blue-100 text-blue-600 p-3 rounded-full flex-shrink-0">
                    <Calendar size={24} />
                  </div>
                  <div className="card-content min-w-0">
                    <h6 className="font-bold text-gray-800 text-sm truncate">
                      Next Available
                    </h6>
                    <p className="text-sm text-gray-600">Today, 2:00 PM</p>
                    <small className="text-xs text-gray-500">CEO - Henil</small>
                  </div>
                </div>

                {/* Floating Card 2: Rating */}
                <div className="floating-card rating-card absolute top-8 -right-8 z-20 bg-white p-4 rounded-lg shadow-xl w-40">
                  <div className="card-content">
                    <p className="text-xs text-gray-500 mb-1">2.5K+ Reviews</p>
                    <div className="rating-stars flex text-yellow-500 mb-1 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-current" />
                      ))}
                    </div>
                    <h6 className="font-bold text-gray-800 text-xl">4.9/5</h6>
                  </div>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="background-elements absolute inset-0 z-0 pointer-events-none">
                <div className="w-32 h-32 bg-blue-100 rounded-full -top-10 -left-10 opacity-50 absolute"></div>
                <div className="w-48 h-48 bg-blue-50 rounded-lg -bottom-12 -right-12 opacity-50 transform rotate-12 absolute"></div>
                <div className="w-20 h-20 border-4 border-blue-200 rounded-full top-1/2 left-1/2 opacity-50 absolute"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
