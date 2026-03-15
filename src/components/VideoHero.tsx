import React, { useState, useEffect } from 'react';
import { Play, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';

const VideoHero = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [videosLoaded, setVideosLoaded] = useState<{ [key: number]: boolean }>({});

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Track section navigation
      if (typeof gtag !== 'undefined') {
        gtag('event', 'scroll_to_section', {
          event_category: 'navigation',
          event_label: sectionId,
          custom_parameter_1: 'aleef_navigation'
        });
      }
      
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  const videos = [
    {
      id: 1,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/aleef-dog_k6lzg2",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_1920,so_0/aleef-dog_k6lzg2.jpg",
      title: "Premium Nutrition for Your",
      highlight: "Beloved Pets",
      description: "Discover our carefully crafted pet food made with natural ingredients for optimal health and happiness"
    },
    {
      id: 2,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_1920/v1757353476/freepik__let-the-cat-eat-from-the-dry-food-plate__36459_zcei8g",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_1920,so_0/v1757353476/freepik__let-the-cat-eat-from-the-dry-food-plate__36459_zcei8g.jpg",
      title: "Nourishing Your",
      highlight: "Feline Friends",
      description: "Premium cat nutrition designed to satisfy your cat's natural cravings and nutritional needs"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 8000); // Change video every 8 seconds

    return () => clearInterval(timer);
  }, [videos.length]);

  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Slider */}
      <div className="absolute inset-0 z-0">
        {videos.map((video, index) => (
          <div
            key={video.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentVideo ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={video.poster}
              webkit-playsinline="true"
              className="w-full h-full object-cover"
              key={`${video.id}-${index === currentVideo ? 'active' : 'inactive'}`}
              onCanPlay={() => {
                setVideosLoaded(prev => ({ ...prev, [index]: true }));
              }}
              onLoadedData={() => {
                console.log(`Video ${index + 1} ready`);
              }}
              onError={(e) => console.error('Video error:', e)}
            >
              <source src={`${video.url}.webm`} type="video/webm" />
              <source src={`${video.url}.mp4`} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-zoom-in">
          {videos[currentVideo].title}
          <span className="text-orange-400"> {videos[currentVideo].highlight}</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-slide-up animation-delay-400">
          {videos[currentVideo].description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-bounce-in animation-delay-600">
          <button 
            onClick={() => scrollToSection('products')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-glow"
          >
            View Products
          </button>
          <button 
            onClick={() => scrollToSection('pet-stories')}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Play className="w-5 h-5" />
            Watch Story
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevVideo}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 animate-glow"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextVideo}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 animate-glow"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Video Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentVideo(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
              currentVideo === index ? 'bg-orange-500 shadow-lg' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce animate-glow">
        <ArrowDown className="w-6 h-6 text-white" />
      </div>
    </section>
  );
};

export default VideoHero;