import React, { useState, useEffect, useRef } from 'react';
import { X, User, Phone, Mail, MapPin, Heart } from 'lucide-react';
import { submitFormData } from '../utils/googleFormSubmission';

interface PopupFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const PopupForm: React.FC<PopupFormProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    petType: '',
    petAge: '',
    location: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // ✅ يمنع الدخول مرتين لو حصل event مزدوج
  const submittingRef = useRef(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;

    setSubmitError(null);
    setIsSubmitting(true);
    
    try {
      await submitFormData({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        petType: formData.petType,
        location: formData.location,
        extraNumeric: formData.petAge, // Map petAge to extraNumeric field
      });
      
      setIsSubmitted(true);
      
      // Track form submission with Google Analytics
      if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
          event_category: 'engagement',
          event_label: 'popup_form',
          custom_parameter_1: 'aleef_lead_generation'
        });
      }
      
      // Auto close after success message
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitError(error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-t-2xl relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-white/80 hover:text-white transition-colors duration-200 hover:scale-110 p-2 -m-2"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-3 animate-bounce-in">
            <img
              src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_100/v1757341519/Aleef-Logo_xqm7xp.png"
              alt="Aleef Logo"
              className="w-12 h-12 object-contain"
            />
            <div>
              <h2 className="text-2xl font-bold text-white">Welcome to Aleef!</h2>
              <p className="text-orange-100">Let's personalize your experience</p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-float" />
          <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white/10 rounded-full animate-float animation-delay-400" />
        </div>

        {/* Form Content */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-gray-600 text-center mb-6 animate-fade-in-up">
                Help us provide the best nutrition recommendations for your beloved pet!
              </p>

              {/* Error Message */}
              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 animate-shake">
                  <p className="text-sm">{submitError}</p>
                </div>
              )}

              {/* Name Field */}
              <div className="animate-slide-up animation-delay-200">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Phone Field */}
              <div className="animate-slide-up animation-delay-300">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Email Field */}
              <div className="animate-slide-up animation-delay-400">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                  placeholder="Enter your email address"
                />
              </div>

              {/* Pet Type Field */}
              <div className="animate-slide-up animation-delay-500">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Heart className="w-4 h-4 inline mr-2" />
                  Pet Type *
                </label>
                <select
                  name="petType"
                  value={formData.petType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                >
                  <option value="">Select your pet type</option>
                  <option value="cat">Cat</option>
                  <option value="dog">Dog</option>
                </select>
              </div>

              {/* Pet Age Field */}
              <div className="animate-slide-up animation-delay-600">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Heart className="w-4 h-4 inline mr-2" />
                  Pet Age *
                </label>
                <select
                  name="petAge"
                  value={formData.petAge}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                >
                  <option value="">Select your pet's age</option>
                  <option value="below_12_months">Below 12 months</option>
                  <option value="above_12_months">Above 12 months</option>
                </select>
              </div>
              {/* Location Field */}
              <div className="animate-slide-up animation-delay-700">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 hover:border-orange-300"
                  placeholder="Enter your city/location"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 mt-6"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Submitting...</span>
                  </div>
                ) : (
                  'Get Personalized Recommendations'
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                We respect your privacy and will never share your information.
              </p>
            </form>
          ) : (
            /* Success Message */
            <div className="text-center py-8 animate-zoom-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-in">
                <Heart className="w-8 h-8 text-green-500 fill-current animate-heartbeat" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Successfully Submitted!</h3>
              <p className="text-gray-600 mb-4">
                Your information has been submitted successfully. We'll provide personalized recommendations for your {formData.petType}!
              </p>
              <div className="bg-orange-50 p-4 rounded-lg">
                <p className="text-orange-800 font-semibold">
                  Welcome to the Aleef family, {formData.name}! We'll provide personalized recommendations for your {formData.petAge === 'below_12_months' ? 'young' : 'adult'} {formData.petType}! 🐾
                </p>
                <p className="text-orange-600 text-sm mt-2">
                  Data successfully submitted ✓
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopupForm;