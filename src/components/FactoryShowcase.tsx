import React, { useState } from 'react';
import { Award, Shield, Users, Cog, CheckCircle, Star, Play, X } from 'lucide-react';

const FactoryShowcase = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const qualityFeatures = [
    {
      icon: Shield,
      title: "Premium Materials",
      description: "Only the finest, natural ingredients sourced from trusted suppliers worldwide"
    },
    {
      icon: Cog,
      title: "Advanced Technology",
      description: "State-of-the-art equipment ensuring consistent quality and safety standards"
    },
    {
      icon: Users,
      title: "Expert Craftsmen",
      description: "Skilled professionals with years of experience in pet nutrition manufacturing"
    },
    {
      icon: Award,
      title: "Quality Certifications",
      description: "ISO certified facility meeting international food safety standards"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Where <span className="text-orange-500">Quality</span> Meets Craftsmanship
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Step inside our state-of-the-art facility where every product is crafted with precision, 
            passion, and an unwavering commitment to excellence.
          </p>
        </div>

        {/* Video Hero Section */}
        <div className="relative mb-20 animate-scale-in animation-delay-400">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <video
              className="w-full h-[400px] md:h-[500px] object-cover"
              poster="https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_1920,so_0/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.jpg"
              muted
              loop
              autoPlay
              playsInline
              preload="auto"
              webkit-playsinline="true"
            >
              <source src="https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.webm" type="video/webm" />
              <source src="https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Video Overlay */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <button
                onClick={() => setIsVideoOpen(true)}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-6 rounded-full transition-all duration-300 hover:scale-110 animate-glow"
              >
                <Play className="w-12 h-12 fill-current" />
              </button>
            </div>

            {/* Quality Badge */}
            <div className="absolute top-6 right-6 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold animate-bounce-in">
              ISO Certified Facility
            </div>

            {/* Tagline Overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 animate-fade-in-up">
                "Excellence in Every Batch"
              </h3>
              <p className="text-gray-200 animate-fade-in-up animation-delay-200">
                Years of Manufacturing Excellence
              </p>
            </div>
          </div>
        </div>

        {/* Quality Guarantee */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 md:p-12 text-center text-white animate-glow">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-full animate-float">
                <CheckCircle className="w-12 h-12" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 animate-fade-in-up">Our Quality Guarantee</h3>
            <p className="text-xl mb-6 animate-fade-in-up animation-delay-200">
              "Every product that leaves our facility meets the highest standards of quality, 
              safety, and nutrition. Your pet's health is our commitment."
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-bounce-in animation-delay-400">
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="font-semibold">100% Natural Ingredients</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="font-semibold">No Artificial Preservatives</span>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="font-semibold">Veterinarian Approved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {[
            { number: "30+", label: "Years Of Animal Nutrition" },
            { number: "100%", label: "Quality Tested" },
            { number: "24/7", label: "Quality Control" },
            { number: "ISO", label: "Certified" }
          ].map((stat, index) => (
            <div key={index} className={`text-center animate-zoom-in animation-delay-${(index + 1) * 200}`}>
              <div className="text-4xl font-bold text-orange-500 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-orange-500 transition-colors duration-200"
            >
              <X className="w-8 h-8" />
            </button>
            <video
              className="w-full rounded-lg"
              controls
              autoPlay
              poster="https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_1920,so_0/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.jpg"
            >
              <source src="https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.webm" type="video/webm" />
              <source src="https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/v1757574679/WhatsApp_Video_2025-09-10_at_5.33.39_PM_cr8uco.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default FactoryShowcase;