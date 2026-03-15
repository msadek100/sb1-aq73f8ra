import React, { useState, useRef, useEffect } from 'react';
import { Share2, Facebook, Twitter, Linkedin, Link, Check, X, Heart } from 'lucide-react';

interface ShareData {
  title: string;
  description: string;
  url: string;
  image?: string;
  hashtags?: string[];
}

interface ShareButtonProps {
  shareData: ShareData;
  variant?: 'default' | 'floating' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({
  shareData,
  variant = 'default',
  size = 'md',
  showLabel = true,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle copy to clipboard
  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareData.url);
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = shareData.url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      
      setCopySuccess(true);
      setShareError(null);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (error) {
      console.error('Failed to copy link:', error);
      setShareError('Failed to copy link');
      setTimeout(() => setShareError(null), 3000);
    }
  };

  // Handle social media sharing
  const handleShare = (platform: string) => {
    const { title, description, url, image, hashtags } = shareData;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const encodedDescription = encodeURIComponent(description);
    const encodedImage = image ? encodeURIComponent(image) : '';
    const hashtagString = hashtags ? hashtags.map(tag => `#${tag}`).join(' ') : '';

    let shareUrl = '';

    try {
      switch (platform) {
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
          break;
        case 'twitter':
          const twitterText = `${title} ${hashtagString}`.trim();
          shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterText)}&url=${encodedUrl}`;
          break;
        case 'linkedin':
          shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`;
          break;
        case 'whatsapp':
          const whatsappText = `${title}\n${description}\n${url}`;
          shareUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
          break;
        default:
          throw new Error('Unsupported platform');
      }

      // Open sharing dialog
      const popup = window.open(
        shareUrl,
        'share-dialog',
        'width=600,height=400,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,directories=no,status=no'
      );

      if (!popup) {
        throw new Error('Popup blocked');
      }

      setIsOpen(false);
      setShareError(null);
    } catch (error) {
      console.error(`Failed to share on ${platform}:`, error);
      setShareError(`Failed to share on ${platform}`);
      setTimeout(() => setShareError(null), 3000);
    }
  };

  // Handle native Web Share API if available
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareData.title,
          text: shareData.description,
          url: shareData.url,
        });
        setIsOpen(false);
        setShareError(null);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Native share failed:', error);
          setShareError('Sharing failed');
          setTimeout(() => setShareError(null), 3000);
        }
      }
    }
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg'
  };

  const buttonSizeClasses = {
    sm: 'p-2',
    md: 'p-2.5',
    lg: 'p-3'
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'floating':
        return 'fixed bottom-6 right-6 z-50 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg hover:shadow-xl';
      case 'minimal':
        return 'bg-transparent hover:bg-gray-100 text-gray-600 hover:text-orange-500 rounded-full';
      default:
        return 'bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full';
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Main Share Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          ${getVariantClasses()}
          ${buttonSizeClasses[size]}
          transition-all duration-200 hover:scale-110
          flex items-center space-x-2
          focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2
        `}
        aria-label="Share content"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Share2 className={sizeClasses[size]} />
        {showLabel && variant === 'default' && (
          <span className="hidden sm:inline font-medium">Share</span>
        )}
      </button>

      {/* Share Options Dropdown */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 bg-white rounded-xl shadow-2xl border border-gray-200 p-4 min-w-[280px] z-[9999] animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Share this content</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600 p-1"
              aria-label="Close share menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Error Message */}
          {shareError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{shareError}</p>
            </div>
          )}

          {/* Social Media Buttons */}
         <div className="space-y-2">
            {/* Facebook */}
            <button
              onClick={() => handleShare('facebook')}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Share on Facebook"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Facebook className="w-5 h-5 text-blue-600 fill-current" />
              </div>
              <span className="font-medium text-gray-900">Facebook</span>
            </button>

            {/* Twitter */}
            <button
              onClick={() => handleShare('twitter')}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Share on Twitter"
            >
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                <Twitter className="w-5 h-5 text-sky-600 fill-current" />
              </div>
              <span className="font-medium text-gray-900">Twitter</span>
            </button>

            {/* LinkedIn */}
            <button
              onClick={() => handleShare('linkedin')}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Share on LinkedIn"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Linkedin className="w-5 h-5 text-blue-700 fill-current" />
              </div>
              <span className="font-medium text-gray-900">LinkedIn</span>
            </button>

            {/* WhatsApp */}
            <button
              onClick={() => handleShare('whatsapp')}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Share on WhatsApp"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </div>
              <span className="font-medium text-gray-900">WhatsApp</span>
            </button>

            {/* Copy Link */}
            <button
              onClick={handleCopyLink}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              aria-label="Copy link"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                {copySuccess ? (
                  <Check className="w-5 h-5 text-green-600" />
                ) : (
                  <Link className="w-5 h-5 text-gray-600" />
                )}
              </div>
              <span className="font-medium text-gray-900">
                {copySuccess ? 'Link copied!' : 'Copy link'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareButton;