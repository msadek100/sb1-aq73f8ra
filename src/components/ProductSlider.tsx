import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Dog',
    tagline: 'Premium Nutrition for Your Loyal Companion',
    description: 'Expertly crafted formulas packed with protein, vitamins, and essential nutrients to keep your dog healthy, active, and thriving at every stage of life.',
    image: 'https://res.cloudinary.com/dk3rhzfde/image/upload/v1773266364/WhatsApp_Image_2026-03-11_at_11.44.49_PM_i7ck7h.jpg',
    accentShade: 'bg-orange-500',
    btnGradient: 'from-orange-500 to-amber-500',
  },
  {
    id: 2,
    name: 'Cat',
    tagline: 'Gourmet Meals for Your Feline Friend',
    description: 'Delicious, nutrient-rich recipes tailored to your cat\'s unique dietary needs, supporting everything from a shiny coat to strong bones and overall vitality.',
    image: 'https://res.cloudinary.com/dk3rhzfde/image/upload/v1773266364/WhatsApp_Image_2026-03-11_at_11.42.49_PM_lesrzi.jpg',
    accentShade: 'bg-amber-600',
    btnGradient: 'from-amber-600 to-orange-500',
  },
  {
    id: 3,
    name: 'Puppy',
    tagline: 'The Perfect Start for Growing Puppies',
    description: 'Specially designed for growing puppies with the right balance of DHA, calcium, and protein to support brain development, strong bones, and boundless energy.',
    image: 'https://res.cloudinary.com/dk3rhzfde/image/upload/v1773266364/WhatsApp_Image_2026-03-11_at_11.45.44_PM_jmrw86.jpg',
    accentShade: 'bg-orange-600',
    btnGradient: 'from-orange-600 to-amber-500',
  },
];

const ProductSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index: number, dir: 'left' | 'right') => {
    if (isTransitioning) return;
    setDirection(dir);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 300);
  }, [isTransitioning]);

  const nextSlide = useCallback(() => {
    const next = (currentIndex + 1) % categories.length;
    goToSlide(next, 'right');
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    const prev = (currentIndex - 1 + categories.length) % categories.length;
    goToSlide(prev, 'left');
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  const current = categories[currentIndex];

  return (
    <section
      id="products"
      className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-orange-500">Products</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our complete range of premium pet nutrition crafted with love
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[480px]">
            <div className="relative overflow-hidden bg-transparent flex items-center justify-center p-6 lg:p-10">
              <div
                className={`w-full h-full flex items-center justify-center transition-all duration-500 ease-out ${
                  isTransitioning
                    ? direction === 'right'
                      ? 'translate-x-full opacity-0'
                      : '-translate-x-full opacity-0'
                    : 'translate-x-0 opacity-100'
                }`}
              >
                <img
                  src={current.image}
                  alt={`${current.name} food`}
                  className="max-w-full max-h-[420px] object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            <div className="relative flex flex-col justify-center p-8 md:p-12 lg:p-16">
              <div
                className={`transition-all duration-500 ease-out ${
                  isTransitioning
                    ? 'opacity-0 translate-y-6'
                    : 'opacity-100 translate-y-0'
                }`}
              >
                <span className={`inline-block px-4 py-1.5 rounded-full text-white text-sm font-semibold mb-6 ${current.accentShade}`}>
                  {current.name} Collection
                </span>

                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {current.tagline}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {current.description}
                </p>

                <a
                  href="https://aleefshop.lovable.app/"
                  className={`inline-flex items-center gap-2 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-r ${current.btnGradient}`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Shop {current.name} Food
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 z-10"
            aria-label="Previous category"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 z-10"
            aria-label="Next category"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-3 mt-8">
          {categories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => goToSlide(index, index > currentIndex ? 'right' : 'left')}
              className={`relative transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'w-10 h-3 bg-orange-500'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to ${cat.name} category`}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-10 max-w-3xl mx-auto">
          {categories.map((cat, index) => (
            <button
              key={cat.id}
              onClick={() => goToSlide(index, index > currentIndex ? 'right' : 'left')}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 bg-white ${
                index === currentIndex
                  ? 'ring-2 ring-orange-500 ring-offset-2 scale-105 shadow-lg'
                  : 'opacity-60 hover:opacity-90'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden flex items-center justify-center p-2">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-0 right-0 text-center text-white font-bold text-sm md:text-base">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
