import React from 'react';

const NutritionBenefits = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tailored Nutrition Card */}
          <div className="relative bg-gradient-to-br from-teal-400 to-teal-500 rounded-3xl p-8 overflow-hidden animate-rotate-in hover:scale-110 transition-all duration-500 cursor-pointer hover:shadow-2xl">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                TAILORED<br />
                NUTRITION<br />
                FOR EVERY<br />
                BREED
              </h3>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 animate-float">
              <img
                src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Dogs"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Cat Cravings Card */}
          <div className="relative bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-3xl p-8 overflow-hidden animate-bounce-in animation-delay-400 hover:scale-110 transition-all duration-500 cursor-pointer hover:shadow-2xl">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                SATISFY<br />
                YOUR<br />
                CAT'S<br />
                CRAVINGS
              </h3>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 animate-float animation-delay-400">
              <img
                src="https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Cat"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Canine Health Card */}
          <div className="relative bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-8 overflow-hidden animate-flip-in animation-delay-800 hover:scale-110 transition-all duration-500 cursor-pointer hover:shadow-2xl">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                CHAMPIONING<br />
                CANINE<br />
                HEALTH
              </h3>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20 animate-float animation-delay-600">
              <img
                src="https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Happy dog owner"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionBenefits;