import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Heart, Share2, ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from 'lucide-react';
import ShareButton from './ShareButton';
import { generateVideoShareData } from '../utils/shareUtils';

const VideoShorts = () => {
  const [isPlaying, setIsPlaying] = useState([false, false, false, false]);
  const [isMuted, setIsMuted] = useState([true, true, true, true]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentMobileVideo, setCurrentMobileVideo] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  
  const videoRefs = [
    useRef<HTMLVideoElement>(null), 
    useRef<HTMLVideoElement>(null), 
    useRef<HTMLVideoElement>(null),
    useRef<HTMLVideoElement>(null)
  ];

  const videos = [
    {
      id: 1,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_720/v1757413068/WhatsApp_Video_2025-09-09_at_1.14.06_PM_cmj6ru",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_720,so_0/v1757413068/WhatsApp_Video_2025-09-09_at_1.14.06_PM_cmj6ru.jpg",
      title: "Premium Pet Nutrition",
      description: "Discover the quality that makes pets happy! 🐾",
      likes: "3.5K",
      shares: "892"
    },
    {
      id: 2,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_720/v1757350950/WhatsApp_Video_2025-09-08_at_3.26.22_PM_qigf1a",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_720,so_0/v1757350950/WhatsApp_Video_2025-09-08_at_3.26.22_PM_qigf1a.jpg",
      title: "Happy Dogs Love Aleef",
      description: "Watch how excited our furry friends get when it's mealtime! 🐕",
      likes: "2.3K",
      shares: "456"
    },
    {
      id: 3,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_720/v1757350970/WhatsApp_Video_2025-09-08_at_3.26.18_PM_uiuim1",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_720,so_0/v1757350970/WhatsApp_Video_2025-09-08_at_3.26.18_PM_uiuim1.jpg",
      title: "Premium Quality Nutrition",
      description: "See the difference quality makes in every bite! ✨",
      likes: "1.8K",
      shares: "321"
    },
    {
      id: 4,
      url: "https://res.cloudinary.com/dggezuxyw/video/upload/q_65,f_auto,w_720/v1757350971/WhatsApp_Video_2025-09-08_at_3.26.20_PM_apd0ph",
      poster: "https://res.cloudinary.com/dggezuxyw/video/upload/q_auto,f_auto,w_720,so_0/v1757350971/WhatsApp_Video_2025-09-08_at_3.26.20_PM_apd0ph.jpg",
      title: "Healthy & Happy Pets",
      description: "Natural ingredients for optimal pet health 🌿",
      likes: "3.1K",
      shares: "678"
    }
  ];

  const maxSlide = Math.max(0, videos.length - 3);

  const togglePlay = (index: number) => {
    const video = videoRefs[index].current;
    if (video) {
      if (isPlaying[index]) {
        video.pause();
        // Track video pause
        if (typeof gtag !== 'undefined') {
          gtag('event', 'video_pause', {
            event_category: 'engagement',
            event_label: videos[index].title,
            custom_parameter_1: 'aleef_video_interaction'
          });
        }
      } else {
        video.play();
        // Track video play
        if (typeof gtag !== 'undefined') {
          gtag('event', 'video_play', {
            event_category: 'engagement',
            event_label: videos[index].title,
            custom_parameter_1: 'aleef_video_interaction'
          });
        }
      }
      const newPlayingState = [...isPlaying];
      newPlayingState[index] = !isPlaying[index];
      setIsPlaying(newPlayingState);
    }
  };

  const toggleMute = (index: number) => {
    const video = videoRefs[index].current;
    if (video) {
      video.muted = !isMuted[index];
      const newMutedState = [...isMuted];
      newMutedState[index] = !isMuted[index];
      setIsMuted(newMutedState);
    }
  };

  const nextSlide = () => {
    setCurrentSlide(prev => Math.min(prev + 1, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Mobile navigation functions
  const nextMobileVideo = () => {
    setCurrentMobileVideo(prev => (prev + 1) % videos.length);
  };

  const prevMobileVideo = () => {
    setCurrentMobileVideo(prev => (prev - 1 + videos.length) % videos.length);
  };

  useEffect(() => {
    // Autoplay all videos simultaneously in mobile view
    videoRefs.forEach((videoRef, index) => {
      const video = videoRef.current;
      if (video) {
        // Start all videos playing
        video.play().then(() => {
          const newPlayingState = [...isPlaying];
          newPlayingState[index] = true;
          setIsPlaying(newPlayingState);
        }).catch((error) => {
          console.log('Autoplay failed for video', index, error);
          // Retry after delay
          setTimeout(() => {
            video.play().catch(() => {
              console.log('Second autoplay attempt failed for video', index);
            });
          }, 1000);
        });
      }
    });
  }, []);

  useEffect(() => {
    if (isAutoplay) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => (prev >= maxSlide ? 0 : prev + 1));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoplay, maxSlide]);

  // Mobile view - show one video at a time
  const renderMobileView = () => {
    return (
      <div className="md:hidden">
        {/* Mobile Video Container */}
        <div className="relative h-[70vh] max-h-[600px] rounded-2xl overflow-hidden shadow-2xl mx-4">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === currentMobileVideo ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Video Container */}
              <div className="relative w-full h-full">
                <video
                  ref={videoRefs[index]}
                  className="w-full h-full object-cover"
                  loop
                  autoPlay={true}
                  muted={isMuted[index]}
                  playsInline
                  preload="auto"
                  poster={video.poster}
                  webkit-playsinline="true"
                  onLoadedData={() => {
                    // Autoplay all videos when they load
                    const video = videoRefs[index].current;
                    if (video) {
                      video.play().catch((error) => {
                        console.log('Autoplay failed for video', index, error);
                        // Try to play again after a short delay
                        setTimeout(() => {
                          video.play().catch(() => {
                            console.log('Second autoplay attempt failed');
                          });
                        }, 1000);
                      });
                    }
                  }}
                  onEnded={() => {
                    const newPlayingState = [...isPlaying];
                    newPlayingState[index] = false;
                    setIsPlaying(newPlayingState);
                    // Restart the video when it ends (loop effect)
                    const video = videoRefs[index].current;
                    if (video) {
                      video.currentTime = 0;
                      video.play();
                    }
                  }}
                  aria-label={`Video: ${video.title}`}
                >
                  <source src={`${video.url}.webm`} type="video/webm" />
                  <source src={`${video.url}.mp4`} type="video/mp4" />
                </video>

                {/* Play/Pause Overlay */}
                <div 
                  className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  onClick={() => togglePlay(index)}
                  role="button"
                  aria-label={isPlaying[index] ? 'Pause video' : 'Play video'}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      togglePlay(index);
                    }
                  }}
                >
                  {!isPlaying[index] && (
                    <div className="bg-black/50 rounded-full p-4 animate-bounce-in">
                      <Play className="w-12 h-12 text-white fill-current" />
                    </div>
                  )}
                </div>

                {/* Video Controls */}
                <div className="absolute top-4 right-4 flex flex-col space-y-3">
                  <button
                    onClick={() => toggleMute(index)}
                    className="bg-black/50 backdrop-blur-sm p-2 rounded-full text-white hover:bg-black/70 transition-all duration-200 hover:scale-110"
                    aria-label={isMuted[index] ? 'Unmute video' : 'Mute video'}
                  >
                    {isMuted[index] ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </div>

                {/* Video Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white font-bold text-lg mb-2 animate-fade-in-up">
                    {video.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 animate-fade-in-up animation-delay-200">
                    {video.description}
                  </p>
                  
                  {/* Engagement Stats */}
                  <div className="flex items-center space-x-4 animate-fade-in-up animation-delay-400">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-500 fill-current animate-heartbeat" />
                      <span className="text-white text-sm">{video.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Share2 className="w-4 h-4 text-white" />
                      <span className="text-white text-sm">{video.shares}</span>
                    </div>
                  </div>
                </div>

                {/* Aleef Logo Watermark */}
                <div className="absolute top-4 left-4">
                  <img
                    src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_100/v1757341519/Aleef-Logo_xqm7xp.png"
                    alt="Aleef"
                    className="w-12 h-12 object-contain opacity-80 animate-float"
                  />
                </div>

                {/* Mobile Action Buttons */}
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={prevMobileVideo}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Previous video"
          >
            <ChevronUp className="w-6 h-6" />
          </button>
          <button
            onClick={nextMobileVideo}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 backdrop-blur-sm hover:bg-black/50 text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
            aria-label="Next video"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Video Counter */}
        <div className="flex justify-center mt-4 space-x-2">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentMobileVideo(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                currentMobileVideo === index ? 'bg-orange-500 w-6' : 'bg-gray-600'
              }`}
              aria-label={`Go to video ${index + 1}`}
            />
          ))}
        </div>

        {/* Mobile Video Info */}
        <div className="text-center mt-4 px-4">
          <p className="text-gray-300 text-sm">
            Video {currentMobileVideo + 1} of {videos.length}
          </p>
        </div>
      </div>
    );
  };

  // Desktop view - slider with multiple videos
  const renderDesktopView = () => {
    return (
      <div className="hidden md:block">
        {/* Video Slider Container */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
          >
            {videos.map((video, index) => (
              <div 
                key={video.id} 
                className="w-1/3 flex-shrink-0 px-3"
              >
                <div className={`relative rounded-2xl overflow-hidden shadow-2xl animate-bounce-in animation-delay-${(index + 1) * 200} hover:scale-105 transition-all duration-500 group`}>
                  {/* Video Container */}
                  <div className="relative aspect-[9/16] max-h-[600px]">
                    <video
                      ref={videoRefs[index]}
                      className="w-full h-full object-cover rounded-2xl"
                      loop
                      autoPlay
                      muted={isMuted[index]}
                      playsInline
                      preload="auto"
                      poster={video.poster}
                      webkit-playsinline="true"
                      onEnded={() => {
                        const newPlayingState = [...isPlaying];
                        newPlayingState[index] = false;
                        setIsPlaying(newPlayingState);
                      }}
                      aria-label={`Video: ${video.title}`}
                    >
                      <source src={`${video.url}.webm`} type="video/webm" />
                      <source src={`${video.url}.mp4`} type="video/mp4" />
                    </video>

                    {/* Play/Pause Overlay */}
                    <div 
                      className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      onClick={() => togglePlay(index)}
                      role="button"
                      aria-label={isPlaying[index] ? 'Pause video' : 'Play video'}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          togglePlay(index);
                        }
                      }}
                    >
                      {!isPlaying[index] && (
                        <div className="bg-black/50 rounded-full p-4 animate-bounce-in">
                          <Play className="w-12 h-12 text-white fill-current" />
                        </div>
                      )}
                    </div>

                    {/* Video Controls */}
                    <div className="absolute top-4 right-4 flex flex-col space-y-3">
                      <button
                        onClick={() => toggleMute(index)}
                        className="bg-black/50 backdrop-blur-sm p-2 rounded-full text-white hover:bg-black/70 transition-all duration-200 hover:scale-110"
                        aria-label={isMuted[index] ? 'Unmute video' : 'Mute video'}
                      >
                        {isMuted[index] ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                      </button>
                    </div>

                    {/* Video Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h3 className="text-white font-bold text-lg mb-2 animate-fade-in-up">
                        {video.title}
                      </h3>
                      <p className="text-gray-300 text-sm mb-4 animate-fade-in-up animation-delay-200">
                        {video.description}
                      </p>
                      
                      {/* Engagement Stats */}
                      <div className="flex items-center space-x-4 animate-fade-in-up animation-delay-400">
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-500 fill-current animate-heartbeat" />
                          <span className="text-white text-sm">{video.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Share2 className="w-4 h-4 text-white" />
                          <span className="text-white text-sm">{video.shares}</span>
                        </div>
                      </div>
                    </div>

                    {/* Aleef Logo Watermark */}
                    <div className="absolute top-4 left-4">
                      <img
                        src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_100/v1757341519/Aleef-Logo_xqm7xp.png"
                        alt="Aleef"
                        className="w-12 h-12 object-contain opacity-80 animate-float"
                      />
                    </div>

                    {/* Desktop Action Buttons */}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 animate-glow disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide === 0}
            aria-label="Previous videos"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 hover:scale-110 animate-glow disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide >= maxSlide}
            aria-label="Next videos"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2" role="tablist" aria-label="Video pagination">
          {Array.from({ length: maxSlide + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 hover:scale-125 ${
                currentSlide === index ? 'bg-orange-500 shadow-lg' : 'bg-gray-600'
              }`}
              role="tab"
              aria-selected={currentSlide === index}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Autoplay Control */}
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsAutoplay(!isAutoplay)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              isAutoplay 
                ? 'bg-orange-500 text-white hover:bg-orange-600' 
                : 'bg-gray-600 text-gray-300 hover:bg-gray-500'
            }`}
            aria-label={isAutoplay ? 'Disable autoplay' : 'Enable autoplay'}
          >
            {isAutoplay ? 'Autoplay On' : 'Autoplay Off'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="pet-stories" className="py-20 bg-gray-900" aria-label="Pet Stories Video Slider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-down">
          <h2 className="text-4xl font-bold text-white mb-4">Pet Stories</h2>
          <p className="text-xl text-gray-300">Real moments with Aleef nutrition</p>
        </div>

        {/* Render mobile or desktop view */}
        {renderMobileView()}
        {renderDesktopView()}

        {/* Call to Action */}
        <div className="text-center mt-16 animate-zoom-in animation-delay-800">
          <h3 className="text-2xl font-bold text-white mb-4">Share Your Pet's Story</h3>
          <p className="text-gray-300 mb-6">Tag us @aleef.petfood to be featured in our next video collection!</p>
          <a 
            href="https://www.instagram.com/aleef.petfood/?igsh=YzljYTk1ODg3Zg%3D%3D#" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-200 hover:scale-105 hover:shadow-xl animate-glow"
          >
            Follow Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoShorts;