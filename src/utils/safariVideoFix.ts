/**
 * Safari Video Compatibility Utilities
 * Handles Safari-specific video issues and provides fallbacks
 */

// Check if browser is Safari
export const isSafari = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = window.navigator.userAgent;
  const isSafariDesktop = /^((?!chrome|android).)*safari/i.test(userAgent);
  const isSafariMobile = /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream;
  
  return isSafariDesktop || isSafariMobile;
};

// Check if device is iOS
export const isIOS = (): boolean => {
  if (typeof window === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(window.navigator.userAgent);
};

// Enhanced video play function with Safari-specific handling
export const playVideoSafely = async (video: HTMLVideoElement): Promise<boolean> => {
  if (!video) return false;

  try {
    // Ensure video is muted for autoplay
    video.muted = true;
    
    // Set required attributes for Safari
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    
    // Attempt to play
    await video.play();
    return true;
  } catch (error) {
    console.warn('Video autoplay failed:', error);
    
    // Safari fallback: try again after user interaction
    if (isSafari()) {
      return handleSafariAutoplayFallback(video);
    }
    
    return false;
  }
};

// Handle Safari autoplay restrictions
const handleSafariAutoplayFallback = (video: HTMLVideoElement): boolean => {
  // Create a user interaction listener
  const playOnInteraction = () => {
    video.play().catch(console.error);
    // Remove listeners after first interaction
    document.removeEventListener('touchstart', playOnInteraction);
    document.removeEventListener('click', playOnInteraction);
  };

  // Add interaction listeners
  document.addEventListener('touchstart', playOnInteraction, { once: true });
  document.addEventListener('click', playOnInteraction, { once: true });
  
  return false; // Indicates manual intervention needed
};

// Check video format compatibility
export const isVideoFormatSupported = (mimeType: string): boolean => {
  if (typeof window === 'undefined') return false;
  
  const video = document.createElement('video');
  return video.canPlayType(mimeType) !== '';
};

// Get optimal video format for Safari
export const getOptimalVideoFormat = (): string => {
  const formats = [
    'video/mp4; codecs="avc1.42E01E"', // H.264 Baseline
    'video/mp4; codecs="avc1.4D401E"', // H.264 Main
    'video/mp4; codecs="avc1.64001E"', // H.264 High
    'video/mp4', // Generic MP4
  ];

  for (const format of formats) {
    if (isVideoFormatSupported(format)) {
      return format;
    }
  }

  return 'video/mp4'; // Fallback
};

// Video loading state manager
export class SafariVideoManager {
  private video: HTMLVideoElement;
  private retryCount: number = 0;
  private maxRetries: number = 3;

  constructor(video: HTMLVideoElement) {
    this.video = video;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.video.addEventListener('loadstart', () => {
      console.log('Video loading started');
    });

    this.video.addEventListener('canplay', () => {
      console.log('Video can play');
      this.attemptAutoplay();
    });

    this.video.addEventListener('error', (e) => {
      console.error('Video error:', e);
      this.handleVideoError();
    });

    this.video.addEventListener('stalled', () => {
      console.warn('Video stalled');
      this.handleVideoStall();
    });
  }

  private async attemptAutoplay(): Promise<void> {
    try {
      await playVideoSafely(this.video);
    } catch (error) {
      console.error('Autoplay failed:', error);
    }
  }

  private handleVideoError(): void {
    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      console.log(`Retrying video load (attempt ${this.retryCount})`);
      
      setTimeout(() => {
        this.video.load();
      }, 1000 * this.retryCount);
    } else {
      console.error('Video failed to load after maximum retries');
      this.showVideoFallback();
    }
  }

  private handleVideoStall(): void {
    // Force reload if video stalls
    setTimeout(() => {
      if (this.video.readyState < 3) { // HAVE_FUTURE_DATA
        this.video.load();
      }
    }, 5000);
  }

  private showVideoFallback(): void {
    // Replace video with poster image or alternative content
    const poster = this.video.getAttribute('poster');
    if (poster && this.video.parentElement) {
      const img = document.createElement('img');
      img.src = poster;
      img.className = this.video.className;
      img.alt = 'Video unavailable';
      
      this.video.parentElement.replaceChild(img, this.video);
    }
  }
}

// Initialize video with Safari compatibility
export const initializeSafariVideo = (video: HTMLVideoElement): SafariVideoManager => {
  // Set Safari-specific attributes
  video.setAttribute('playsinline', 'true');
  video.setAttribute('webkit-playsinline', 'true');
  video.setAttribute('preload', 'metadata');
  
  // Ensure muted for autoplay
  video.muted = true;
  
  return new SafariVideoManager(video);
};

// Detect video loading issues
export const diagnoseVideoIssues = (video: HTMLVideoElement): void => {
  console.group('Video Diagnostics');
  console.log('Video element:', video);
  console.log('Ready state:', video.readyState);
  console.log('Network state:', video.networkState);
  console.log('Current src:', video.currentSrc);
  console.log('Video error:', video.error);
  console.log('Paused:', video.paused);
  console.log('Muted:', video.muted);
  console.log('Autoplay:', video.autoplay);
  console.log('PlaysInline:', video.playsInline);
  console.log('Browser is Safari:', isSafari());
  console.log('Device is iOS:', isIOS());
  console.groupEnd();
};