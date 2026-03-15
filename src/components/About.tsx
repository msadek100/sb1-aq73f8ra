import React from 'react';
import { Shield, Heart, Leaf, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Shield,
      title: "Premium Quality",
      description: "Only the finest ingredients make it into our pet food, ensuring optimal nutrition and taste."
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every batch is crafted with care, understanding that pets are family members who deserve the best."
    },
    {
      icon: Leaf,
      title: "Natural Ingredients",
      description: "We source organic, natural ingredients without artificial preservatives or fillers."
    },
    {
      icon: Award,
      title: "Vet Approved",
      description: "Our formulations are developed and approved by veterinary nutritionists."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-orange-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-in-left">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Why Choose <span className="text-orange-500">Aleef?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 animate-fade-in-up animation-delay-200">
              For over a decade, Aleef has been committed to providing premium nutrition for pets. 
              We understand that your furry friends are more than just pets – they're family members 
              who deserve the very best care and nutrition.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className={`flex items-start space-x-4 animate-bounce-in animation-delay-${(index + 1) * 200} hover:scale-105 transition-transform duration-200`}>
                  <div className="bg-orange-100 p-3 rounded-full animate-rotate-in animation-delay-400">
                    <feature.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative animate-slide-in-right">
            <img
              src="https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Happy pets"
              className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl animate-zoom-in animation-delay-800 hover:scale-110 transition-transform duration-300">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-full animate-heartbeat">
                  <Award className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">30+</p>
                  <p className="text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;