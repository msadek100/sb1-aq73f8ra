import React, { useState } from 'react';
import { X, Heart, Share2, ShoppingCart, Award, Leaf, Shield, Plus, Minus, CheckCircle, Clock } from 'lucide-react';
import ShareButton from './ShareButton';
import { generateProductShareData } from '../utils/shareUtils';

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  subcategory: string;
  ageTag: string;
  price: string;
  rating: number;
  reviews: number;
  weights: string[];
  description: string;
  inStock: boolean;
}

interface ProductDetailsProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, isOpen, onClose }) => {
  const [selectedWeight, setSelectedWeight] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  // Set initial weight if not selected - must be before conditional return
  React.useEffect(() => {
    if (product && product.weights.length > 0 && !selectedWeight) {
      setSelectedWeight(product.weights[0]);
    }
  }, [product, selectedWeight]);

  if (!isOpen || !product) return null;

  // Enhanced product data based on the product
  const getProductDetails = (product: Product) => {
    const baseDetails = {
      rating: product.rating,
      reviews: product.reviews,
      price: product.price,
      features: [
        "Premium natural ingredients",
        "Complete balanced nutrition",
        "No artificial preservatives",
        "Veterinarian approved"
      ],
      ingredients: [
        "Chicken meat",
        "Brown rice", 
        "Sweet Corn",
        "Sweet potato",
        "Peas",
        "Chicken fat",
        "Fish oil",
        "Vitamins & minerals"
      ],
      nutritionalInfo: {
        protein: "34.00%",
        fat: "14.30%",
        ash: "6.00%",
        fiber: "4.08%",
        calcium: "1.44%",
        metabolizableEnergy: "3500 Kcal/kg"
      },
      feedingGuide: [
        { weight: "10-15kg", lowActivity: "163-205g", moderateActivity: "219-277g", highActivity: "253-319g" },
        { weight: "15-20kg", lowActivity: "216-255g", moderateActivity: "290-343g", highActivity: "334-395g" },
        { weight: "20-25kg", lowActivity: "264-301g", moderateActivity: "356-406g", highActivity: "410-467g" },
        { weight: "25-30kg", lowActivity: "310-346g", moderateActivity: "418-465g", highActivity: "481-536g" },
        { weight: "30-35kg", lowActivity: "354-396g", moderateActivity: "477-492g", highActivity: "549-602g" },
        { weight: "35-40kg", lowActivity: "405-438g", moderateActivity: "493-515g", highActivity: "639-692g" },
        { weight: "40-45kg", lowActivity: "446-478g", moderateActivity: "517-554g", highActivity: "704-755g" },
        { weight: "45-50kg", lowActivity: "486-518g", moderateActivity: "563-600g", highActivity: "768-818g" },
        { weight: "50-60kg", lowActivity: "526-556g", moderateActivity: "608-644g", highActivity: "830-878g" },
        { weight: "60-70kg", lowActivity: "601-630g", moderateActivity: "687-730g", highActivity: "949-995g" }
      ]
    };

    // Customize based on product type
    if (product.subcategory === 'small-breed-puppy' || product.name.toLowerCase().includes('puppy small breed')) {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "DHA for brain development",
          "Tailored for small breed puppies",
          "High energy density for growth",
          "Small kibble size for small mouths"
        ],
        nutritionalInfo: {
          protein: "30.00%",
          fat: "14.00%",
          fiber: "5.00%",
          calcium: "1.00%",
          metabolizableEnergy: "3500 Kcal/kg"
        },
        feedingGuide: [
          { weight: "1", daily: "30-59" },
          { weight: "2", daily: "50-99" },
          { weight: "3", daily: "67-135" },
          { weight: "4", daily: "84-167" },
          { weight: "5", daily: "99-198" },
          { weight: "6", daily: "113-227" },
          { weight: "7", daily: "144-255" },
          { weight: "8", daily: "159-281" },
          { weight: "9", daily: "174-307" },
          { weight: "10", daily: "189-377" }
        ]
      };
    }

    if (product.subcategory === 'large-breed-puppy' || product.name.toLowerCase().includes('puppy') && product.name.toLowerCase().includes('large breed')) {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "DHA for brain development",
          "Calcium for strong bones",
          "High protein for growth",
          "Easy to digest formula"
        ],
        nutritionalInfo: {
          protein: "30.00%",
          fat: "14.00%",
          ash: "6.00%",
          fiber: "5.00%",
          calcium: "1.30%",
          metabolizableEnergy: "3500 Kcal/kg"
        },
        feedingGuide: [
          { weight: "3-5", lowActivity: "105", moderateActivity: "139", highActivity: "174" },
          { weight: "5-10", lowActivity: "175", moderateActivity: "221", highActivity: "267" },
          { weight: "10-15", lowActivity: "268", moderateActivity: "329", highActivity: "390" },
          { weight: "15-20", lowActivity: "390", moderateActivity: "443", highActivity: "497" },
          { weight: "20-25", lowActivity: "498", moderateActivity: "532", highActivity: "566" },
          { weight: "25-30", lowActivity: "566", moderateActivity: "600", highActivity: "635" },
          { weight: "30-35", lowActivity: "635", moderateActivity: "666", highActivity: "698" },
          { weight: "35-45", lowActivity: "698", moderateActivity: "804", highActivity: "911" }
        ]
      };
    }

    // Check if this is a kitten product
    if (product.name.toLowerCase().includes('kitten') || product.subcategory === 'kitten') {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "DHA for brain development",
          "High protein for growth",
          "Taurine for heart health",
          "Easy to digest formula"
        ],
        ingredients: [
          "Chicken meat",
          "Brown rice",
          "Sweet Corn", 
          "Sweet potato",
          "Peas",
          "Chicken fat",
          "Salmon Fish oil",
          "Taurine",
          "Vitamins & minerals"
        ],
        nutritionalInfo: {
          protein: "34.00%",
          fat: "14.30%",
          fiber: "4.08%",
          calcium: "1.44%",
          metabolizableEnergy: "3550 Kcal/kg"
        },
        feedingGuide: [
          { weight: "0.45-1", daily: "25-35" },
          { weight: "1-1.5", daily: "35-45" },
          { weight: "1.5-2", daily: "45-55" },
          { weight: "2-2.5", daily: "55-65" },
          { weight: "2.5-3", daily: "65-75" },
          { weight: "3-3.5", daily: "75-85" },
          { weight: "3.5-4", daily: "85-90" }
        ]
      };
    }

    if (product.name.toLowerCase().includes('cat')) {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "Taurine for heart health",
          "Omega fatty acids",
          "Hairball control formula",
          "Urinary tract support"
        ],
        ingredients: [
          "Chicken meat",
          "Brown rice",
          "Sweet Corn", 
          "Sweet potato",
          "Peas",
          "Chicken fat",
          "Salmon Fish oil",
          "Taurine",
          "Vitamins & minerals"
        ],
        nutritionalInfo: {
          protein: "30.00%",
          fat: "14.00%",
          fiber: "5.00%",
          calcium: "1.00%",
          metabolizableEnergy: "3550 Kcal/kg"
        },
        feedingGuide: [
          { weight: "1-2", daily: "30-35" },
          { weight: "3", daily: "35-45" },
          { weight: "4", daily: "45-55" },
          { weight: "5", daily: "55-65" },
          { weight: "6", daily: "65-75" },
          { weight: "7", daily: "75-85" },
          { weight: "8", daily: "85-95" }
        ]
      };
    }

    // Small breed adult dogs (Premium Pack Small Breed Adult)
    if (product.subcategory === 'small-breed-adult' || product.name.toLowerCase().includes('small breed adult')) {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "Tailored for small breed dogs",
          "High energy density",
          "Small kibble size",
          "Supports healthy digestion"
        ],
        nutritionalInfo: {
          protein: "26.00%",
          fat: "14.00%",
          fiber: "5.00%",
          calcium: "1.30%",
          metabolizableEnergy: "3500 Kcal/kg"
        },
        feedingGuide: [
          { weight: "1", lowActivity: "30", moderateActivity: "35", highActivity: "47" },
          { weight: "2", lowActivity: "50", moderateActivity: "59", highActivity: "79" },
          { weight: "3", lowActivity: "68", moderateActivity: "80", highActivity: "107" },
          { weight: "4", lowActivity: "85", moderateActivity: "100", highActivity: "133" },
          { weight: "5", lowActivity: "100", moderateActivity: "118", highActivity: "157" },
          { weight: "6", lowActivity: "115", moderateActivity: "135", highActivity: "180" },
          { weight: "7", lowActivity: "129", moderateActivity: "152", highActivity: "202" },
          { weight: "8", lowActivity: "143", moderateActivity: "168", highActivity: "223" },
          { weight: "9", lowActivity: "156", moderateActivity: "183", highActivity: "244" },
          { weight: "10", lowActivity: "156", moderateActivity: "183", highActivity: "244" }
        ]
      };
    }

    if (product.name.toLowerCase().includes('large breed')) {
      return {
        ...baseDetails,
        description: product.description,
        features: [
          "High Quality Animal Protein",
          "Supports Strong Bones and Joint Health",
          "Reduces Stool Odor",
          "Supports Healthy Digestion and Skin"
        ],
        nutritionalInfo: {
          protein: "26.00%",
          fat: "14.00%",
          fiber: "5.00%",
          calcium: "1.30%",
        metabolizableEnergy: "3500 Kcal/kg"
        }
      };
    }

    return {
      ...baseDetails,
      description: product.description
    };
  };

  const details = getProductDetails(product);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  // Generate share data for the product
  const shareData = product ? generateProductShareData({
    name: product.name,
    description: product.description,
    image: product.image,
    category: product.category
  }) : null;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Award className="w-5 h-5 text-orange-500 mr-2" />
                Key Features
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {details.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Nutritional Analysis</h4>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(details.nutritionalInfo).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-2xl font-bold text-orange-500">{value}</div>
                      <div className="text-sm text-gray-600 capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'ingredients':
        return (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Leaf className="w-5 h-5 text-green-500 mr-2" />
              Ingredients List
            </h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="space-y-2">
                {details.ingredients.map((ingredient, index) => (
                  <li key={index} className="text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></span>
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      
      case 'feeding':
        return (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Feeding Recommendation</h4>
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800 mb-2">
                <strong>Important:</strong> These are general guidelines. Adjust portions based on your pet's activity level, age, and body condition.
              </p>
            </div>
            
            {/* Check if this is a large breed product with detailed feeding guide */}
            {(product.name.toLowerCase().includes('large breed') || product.subcategory === 'large-breed-adult' || product.subcategory === 'large-breed-puppy' || product.subcategory === 'small-breed-adult') ? (
              <div>
                <h5 className="font-semibold text-gray-900 mb-3">Recommended quantity of food per animal in g/day</h5>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                    <thead>
                      <tr className="bg-orange-100">
                        <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">
                          {product.subcategory === 'small-breed-adult' ? 'Dog weight/kg' : 'Dog weight/kg'}
                        </th>
                        <th className="border border-gray-300 px-4 py-3 text-center font-semibold text-gray-900" colSpan={3}>Food amount (g/day)</th>
                      </tr>
                      <tr className="bg-orange-50">
                        <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-700"></th>
                        <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700">Low activity</th>
                        <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700">Moderate activity</th>
                        <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium text-gray-700">High activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {details.feedingGuide.map((guide, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                          <td className="border border-gray-300 px-4 py-2 font-medium text-gray-900">{guide.weight}</td>
                          <td className="border border-gray-300 px-4 py-2 text-center text-gray-700">{guide.lowActivity}</td>
                          <td className="border border-gray-300 px-4 py-2 text-center text-gray-700">{guide.moderateActivity}</td>
                          <td className="border border-gray-300 px-4 py-2 text-center text-gray-700">{guide.highActivity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Metabolizable Energy Info */}
                <div className="mt-4 bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <strong>Metabolizable Energy (ME):</strong> {details.nutritionalInfo.metabolizableEnergy || '3500 Kcal/kg'}
                  </p>
                </div>
              </div>
            ) : (
              /* Standard feeding guide for other products */
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">
                        {product.name.toLowerCase().includes('cat') || product.name.toLowerCase().includes('kitten') ? 
                          (product.name.toLowerCase().includes('kitten') ? 'Kitten weight/kg' : 'Cat weight/kg') : 
                          'Pet Weight'}
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-900">
                        {product.name.toLowerCase().includes('cat') || product.name.toLowerCase().includes('kitten') ? 
                          'Food amount g/day' : 
                          'Daily Amount'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {details.feedingGuide.map((guide, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="border border-gray-300 px-4 py-2">{guide.weight}</td>
                        <td className="border border-gray-300 px-4 py-2">
                          {product.name.toLowerCase().includes('cat') || product.name.toLowerCase().includes('kitten') ? 
                            guide.daily : 
                            (guide.daily || `${guide.lowActivity} - ${guide.highActivity}`)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {/* Metabolizable Energy Info for Cats */}
            {(product.name.toLowerCase().includes('cat') || product.name.toLowerCase().includes('kitten')) && (
              <div className="mt-4 bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Metabolizable Energy (ME):</strong> 3550 Kcal/kg
                </p>
              </div>
            )}
            
            <p className="text-sm text-gray-600 mt-4">
              * Divide daily amount into 2-3 meals. Always provide fresh water.
            </p>
          </div>
        );
      
      case 'aafco':
        return (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Shield className="w-5 h-5 text-blue-500 mr-2" />
              AAFCO Statement
            </h4>
            <div className="bg-blue-50 rounded-lg p-6 space-y-4">
              <div>
                <h5 className="font-semibold text-blue-900 mb-2">Nutritional Adequacy Statement</h5>
                <p className="text-blue-800 text-sm leading-relaxed">
                  {product.name} is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for {product.name.toLowerCase().includes('puppy') ? 'growth and reproduction' : 'adult maintenance'}.
                </p>
              </div>
              
              <div>
                <h5 className="font-semibold text-blue-900 mb-2">Feeding Trial Statement</h5>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Animal feeding tests using AAFCO procedures substantiate that {product.name} provides complete and balanced nutrition for {product.name.toLowerCase().includes('puppy') ? 'growing puppies' : product.name.toLowerCase().includes('cat') ? 'adult cats' : 'adult dogs'}.
                </p>
              </div>
              
              <div>
                <h5 className="font-semibold text-blue-900 mb-2">Life Stage</h5>
                <p className="text-blue-800 text-sm">
                  <strong>Intended for:</strong> {product.name.toLowerCase().includes('puppy') ? 'Puppies and pregnant/nursing dogs' : product.name.toLowerCase().includes('kitten') ? 'Kittens and pregnant/nursing cats' : product.name.toLowerCase().includes('cat') ? 'Adult cats' : 'Adult dogs'}
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'additives':
        return (
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="w-5 h-5 text-purple-500 mr-2" />
              Nutritional Additives
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Vitamins */}
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-900 mb-3">Vitamins</h5>
                <ul className="space-y-1 text-sm text-purple-800">
                  <li>• Vitamin A (Retinyl Acetate)</li>
                  <li>• Vitamin D3 (Cholecalciferol)</li>
                  <li>• Vitamin E (Alpha-Tocopherol)</li>
                  <li>• Vitamin K3 (Menadione)</li>
                  <li>• Vitamin B1 (Thiamine)</li>
                  <li>• Vitamin B2 (Riboflavin)</li>
                  <li>• Vitamin B6 (Pyridoxine)</li>
                  <li>• Vitamin B12 (Cobalamin)</li>
                  <li>• Niacin (Nicotinic Acid)</li>
                  <li>• Folic Acid</li>
                  <li>• Biotin</li>
                  <li>• Pantothenic Acid</li>
                </ul>
              </div>
              
              {/* Minerals */}
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-900 mb-3">Minerals</h5>
                <ul className="space-y-1 text-sm text-green-800">
                  <li>• Iron (Ferrous Sulfate)</li>
                  <li>• Zinc (Zinc Oxide)</li>
                  <li>• Copper (Copper Sulfate)</li>
                  <li>• Manganese (Manganese Oxide)</li>
                  <li>• Iodine (Potassium Iodide)</li>
                  <li>• Selenium (Sodium Selenite)</li>
                  <li>• Calcium Carbonate</li>
                  <li>• Dicalcium Phosphate</li>
                  <li>• Potassium Chloride</li>
                  <li>• Sodium Chloride</li>
                </ul>
              </div>
              
              {/* Additional Supplements */}
              <div className="bg-orange-50 rounded-lg p-4 md:col-span-2">
                <h5 className="font-semibold text-orange-900 mb-3">Additional Supplements</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-orange-800">
                  <ul className="space-y-1">
                    {product.name.toLowerCase().includes('cat') && <li>• Taurine (for cats)</li>}
                    <li>• L-Carnitine</li>
                    <li>• Choline Chloride</li>
                  </ul>
                  <ul className="space-y-1">
                    <li>• Probiotics (Lactobacillus)</li>
                    <li>• Prebiotics (FOS)</li>
                    <li>• Omega-3 Fatty Acids</li>
                  </ul>
                  <ul className="space-y-1">
                    <li>• Antioxidants</li>
                    <li>• Glucosamine (for joints)</li>
                    <li>• Yucca Extract</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl z-10">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors duration-200 hover:scale-110 p-2 -m-2"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex items-center space-x-3">
            <img
              src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_80/v1757341519/Aleef-Logo_xqm7xp.png"
              alt="Aleef Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Product Details</h2>
              <p className="text-gray-600">Premium Pet Nutrition</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Product Image */}
            <div>
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-contain bg-gray-50 rounded-xl shadow-lg"
                  loading="eager"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full h-96 bg-gray-100 rounded-xl shadow-lg flex items-center justify-center text-gray-400';
                      fallback.innerHTML = '<span class="text-lg">Image not available</span>';
                      parent.appendChild(fallback);
                    }
                  }}
                />
                {/* Tags */}
                <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {product.ageTag}
                </div>
                <div className={`absolute top-4 left-4 text-white px-3 py-1 rounded-full text-sm font-semibold ${
                  product.category === 'Premium Series' || product.category === 'Premium Adult' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-500' 
                    : 'bg-green-500'
                }`}>
                  {product.category}
                </div>
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">Out of Stock</span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-orange-500">{details.price}</span>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">{details.description}</p>

              {/* Weight Selection */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Package Size</h3>
                <div className="flex flex-wrap gap-2">
                  {product.weights.map((weight) => (
                    <button
                      key={weight}
                      onClick={() => setSelectedWeight(weight)}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors duration-200 ${
                        selectedWeight === weight
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-300 hover:border-orange-300'
                      }`}
                    >
                      {weight}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              {/* Action Buttons */}
              <div className="flex space-x-4 mb-6">
                <a
                  href={`https://wa.me/201055589830?text=Hi, I'm interested in ordering ${product.name} (${selectedWeight})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{product.inStock ? 'Order via WhatsApp' : 'Out of Stock'}</span>
                </a>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-3 rounded-full transition-colors duration-200">
                  <Heart className="w-5 h-5" />
                </button>
                {shareData && (
                  <ShareButton 
                    shareData={shareData}
                    variant="minimal"
                    size="md"
                    showLabel={false}
                    className="relative z-10"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex space-x-8 border-b border-gray-200 mb-6">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'ingredients', label: 'Ingredients' },
                { id: 'feeding', label: 'Feeding Guide' },
                { id: 'aafco', label: 'AAFCO Statement' },
                { id: 'additives', label: 'Nutritional Additives' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[300px]">
              {renderTabContent()}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;