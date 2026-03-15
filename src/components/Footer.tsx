import React from 'react';
import { Heart, Facebook, Instagram, Mail, Phone, MapPin, Play, MessageCircle } from 'lucide-react';

// Custom TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
  </svg>
);

// Custom WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
  </svg>
);

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="animate-fade-in-up">
            <div className="flex items-center space-x-2 mb-6">
              <img
                src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_100/v1757341519/Aleef-Logo_xqm7xp.png"
                alt="Aleef Logo"
                className="w-14 h-14 object-contain hover:scale-110 transition-transform duration-300 animate-heartbeat"
              />
            </div>
            <p className="text-gray-400 mb-6">
              Premium pet nutrition crafted with love and the finest natural ingredients for your beloved companions.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/people/Aleef/61552750551002/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Facebook 
                  className="w-6 h-6 hover:scale-125 transition-transform duration-200 animate-float" 
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'social_media',
                        event_label: 'facebook',
                        custom_parameter_1: 'aleef_social_engagement'
                      });
                    }
                  }}
                />
              </a>
              <a href="https://wa.me/201055589830" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <WhatsAppIcon 
                  className="w-6 h-6 hover:scale-125 transition-transform duration-200 animate-float animation-delay-100" 
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'social_media',
                        event_label: 'whatsapp',
                        custom_parameter_1: 'aleef_social_engagement'
                      });
                    }
                  }}
                />
              </a>
              <a href="https://www.tiktok.com/@aleef.petfood?_t=ZS-8zdbJfcGfYo&_r=1" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <TikTokIcon 
                  className="w-6 h-6 hover:scale-125 transition-transform duration-200 animate-float animation-delay-200" 
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'social_media',
                        event_label: 'tiktok',
                        custom_parameter_1: 'aleef_social_engagement'
                      });
                    }
                  }}
                />
              </a>
              <a href="https://www.instagram.com/aleef.petfood?igsh=YzljYTk1ODg3Zg==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Instagram 
                  className="w-6 h-6 hover:scale-125 transition-transform duration-200 animate-float animation-delay-300" 
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'social_media',
                        event_label: 'instagram',
                        custom_parameter_1: 'aleef_social_engagement'
                      });
                    }
                  }}
                />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Play 
                  className="w-6 h-6 hover:scale-125 transition-transform duration-200 animate-float animation-delay-400" 
                  onClick={() => {
                    if (typeof gtag !== 'undefined') {
                      gtag('event', 'click', {
                        event_category: 'social_media',
                        event_label: 'youtube',
                        custom_parameter_1: 'aleef_social_engagement'
                      });
                    }
                  }}
                />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animation-delay-200">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">Home</a></li>
              <li><a href="#products" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">Products</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">About Us</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="animate-fade-in-up animation-delay-400">
            <h3 className="text-lg font-semibold mb-6">Products</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">Dog Food</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-all duration-200 hover:translate-x-2">Cat Food</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-fade-in-up animation-delay-600">
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 hover:scale-105 transition-transform duration-200">
                <Mail className="w-5 h-5 text-orange-500" />
                <span className="text-gray-400">info@petologyeg.com</span>
              </div>
              <div className="flex items-start space-x-3 hover:scale-105 transition-transform duration-200">
                <MapPin className="w-5 h-5 text-orange-500 mt-1" />
                <span className="text-gray-400">El-Nasr Rd, Masaken Al Mohandesin, Nasr City, Cairo Governorate 4451801</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2024 Aleef Pet Food. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;