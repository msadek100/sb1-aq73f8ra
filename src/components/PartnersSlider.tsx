import React from 'react';

const PartnersSlider = () => {
  const partners = [
    {
      id: 1,
      name: "MR",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264126/mr_jxizch.png"
    },
    {
      id: 2,
      name: "Amazon",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264119/Untitled-1_mkn0zm.png"
    },
    {
      id: 3,
      name: "Amin Pet Shop",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264111/amin_lmvats.png"
    },
    {
      id: 4,
      name: "InstaShop",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264111/insta_m27qnb.png"
    },
    {
      id: 5,
      name: "Talabat",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264110/talabat_logo_EN_byu8nk.png"
    },
    {
      id: 6,
      name: "EGY Puppy",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264110/EGY-Puppy-Logo-2-416x13900000_wk5kks.png"
    },
    {
      id: 7,
      name: "1Dogs",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264108/1dogs_ge2vsx.png"
    },
    {
      id: 8,
      name: "DogZone",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264108/dog_nrnaoz.png"
    },
    {
      id: 9,
      name: "Jumia",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264109/jum_tjpe4n.png"
    },
    {
      id: 10,
      name: "Pawsket",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264110/pawsket_aq8md2.png"
    },
    {
      id: 11,
      name: "Partner",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264106/327175156_1125066534841284_3353214921182508256_n_yoacad.png"
    },
    {
      id: 12,
      name: "Happet",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264107/happet_oddl3h.png"
    },
    {
      id: 13,
      name: "Noon",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264106/%D9%86%D9%88%D9%86_obxitl.png"
    },
    {
      id: 14,
      name: "Zima Pet Center",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264107/zima_pomtzg.png"
    },
    {
      id: 15,
      name: "7 Pets",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264105/7-pets_ssywq6.png"
    },
    {
      id: 16,
      name: "Ziggy Pupps",
      logo: "https://res.cloudinary.com/dk3rhzfde/image/upload/v1773264105/ziggy_grz2ej.png"
    }
  ];

  // Duplicate partners array for seamless infinite scroll
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-500">Trusted Partners</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Working together with leading retailers to bring Aleef nutrition to pets everywhere
          </p>
        </div>

        {/* Animated Partners Slider */}
        <div className="relative">
          {/* Two-Row Slider Container */}
          <div className="space-y-8">
            {/* First Row */}
            <div className="flex animate-scroll">
              {duplicatedPartners.slice(0, 15).map((partner, index) => (
                <div 
                  key={`row1-${partner.id}-${index}`}
                  className="flex-shrink-0 w-40 h-20 mx-6 flex items-center justify-center group"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain transition-all duration-300 hover:scale-110 opacity-100"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            
            {/* Second Row - Reverse Direction */}
            <div className="flex animate-scroll-reverse">
              {duplicatedPartners.slice(7, 21).map((partner, index) => (
                <div 
                  key={`row2-${partner.id}-${index}`}
                  className="flex-shrink-0 w-40 h-20 mx-6 flex items-center justify-center group"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain transition-all duration-300 hover:scale-110 opacity-100"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 md:p-10 text-white shadow-lg">
            <h3 className="text-xl md:text-2xl font-bold mb-3">Become Our Partner</h3>
            <p className="text-orange-100 mb-6 max-w-md mx-auto">
              Join our network of trusted retailers and bring premium pet nutrition to your customers
            </p>
            <a 
              href="https://wa.me/201055589830?text=I'm interested in becoming an Aleef partner" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white text-orange-500 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200 hover:scale-105 hover:shadow-xl"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSlider;