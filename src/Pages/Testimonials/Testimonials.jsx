import Header from '../../Layout/Header/Header';
import React from 'react';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
const Testimonials = () => {
  const reviews = [
    {
      name: "Bernard Brunet",
      role: "CEO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
      text: "The team at Webnixora provided comprehensive web development and graphic design services that exceeded our expectations. Their ability to understand our needs was impressive.",
      stars: 5
    },
    {
      name: "Annie",
      role: "Upwork Client",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      text: "Our collaboration with Webnixora resulted in a beautifully designed WordPress site paired with a targeted digital marketing strategy that increased our traffic significantly.",
      stars: 5
    }
  ];

  return (
    <section className="bg-[#0a0a1a] py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      
      {/* Background Glows (Hero Section style) */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-red-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[2px] w-10 bg-red-600"></span>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">Testimonials</h4>
            <span className="h-[2px] w-10 bg-red-600"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Real Stories From <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.4)]">The People We Help</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reviews.map((review, index) => (
            <div key={index} className="group relative bg-white/5 backdrop-blur-sm p-10 md:p-14 rounded-2xl border border-white/10 hover:border-red-600/50 transition-all duration-500">
              
              {/* Red Quote Icon Overlay */}
              <div className="absolute top-0 right-10 transform -translate-y-1/2 group-hover:scale-110 transition-transform">
                <div className="bg-red-600 text-white p-5 rounded-b-3xl shadow-[0_10px_20px_rgba(220,38,38,0.3)]">
                  <FaQuoteRight size={28} />
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                {/* Client Photo with Glow */}
                <div className="relative mb-6">
                   <div className="absolute -inset-1 bg-red-600 rounded-full blur opacity-25 group-hover:opacity-60 transition-opacity"></div>
                   <img 
                    src={review.image} 
                    alt={review.name} 
                    className="relative w-24 h-24 rounded-full object-cover border-4 border-[#0a0a1a] shadow-2xl"
                  />
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-red-500 transition-colors">
                  {review.name}
                </h3>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-4 italic">
                  {review.role}
                </p>
                
                {/* Stars with Hero Glow */}
                <div className="flex gap-1 mb-8 text-red-600 drop-shadow-[0_0_8px_rgba(220,38,38,0.6)]">
                  {[...Array(review.stars)].map((_, i) => (
                    <FaStar key={i} size={16} />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 leading-relaxed italic text-lg lg:px-6">
                  "{review.text}"
                </p>
              </div>

              {/* Decorative Bottom Line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] w-0 bg-red-600 group-hover:w-1/2 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;