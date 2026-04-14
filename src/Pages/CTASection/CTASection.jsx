import Header from '../../Layout/Header/Header';
import React from 'react';
const CTASection = () => {
  return (
    <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 overflow-hidden  flex flex-col justify-center">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1500&q=80')`, // Laptop/Office background
        }}
      >
        {/* Dark Gradient Overlay to match your Hero section */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a1a] via-[#0a0a1a]/90 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto  animate__animated animate__zoomIn">
        <div className="max-w-3xl">
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
           Where Creative Vision  <br />
            <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">
             Meets Digital Innovation. Let’s Build Your Future!
            </span>
          </h2>

          {/* Description */}
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
            Effective SEO strategies not only elevate a website's visibility but also 
            drive targeted traffic, enhance user experience, and increase conversion rates.
          </p>

          {/* Buttons Group */}
          <div className="flex flex-wrap gap-5">
            {/* Primary Button */}
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-10 rounded shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all transform hover:-translate-y-1 flex items-center gap-2">
              Get Started Now <span>→</span>
            </button>

            {/* Secondary Button */}
            <button className="bg-white hover:bg-red-600 hover:text-white text-black font-bold py-4 px-10 rounded transition-all transform hover:-translate-y-1">
              Request A Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Optional: Red Decorative Blur for extra glow */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full"></div>
    </section>
  );
};

export default CTASection;