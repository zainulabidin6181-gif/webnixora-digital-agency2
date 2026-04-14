import Header from "../../Layout/Header/Header"
import React from 'react';
const WebnixoraAboutDark = () => {
  return (
    <section className="relative bg-[#1a1a2e] py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Background Decorative Gradient (Hero Section se match karta hua) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-900/10 blur-[100px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: Professional Image with Glowing Effect */}
        <div className="w-full lg:w-1/2 relative animate__animated animate__fadeInLeft">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-transparent blur opacity-25 rounded-lg"></div>
          <div className="relative bg-gray-900 p-2 rounded-lg">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" 
              alt="Webnixora Team" 
              className="w-full h-auto object-cover rounded shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-500"
            />
          </div>
          {/* Floating Circle like Hero section */}
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-red-600 rounded-full flex items-center justify-center border-4 border-[#1a1a2e] shadow-xl animate-bounce">
             <span className="text-[10px] text-white font-bold text-center leading-tight">GROW<br/>WITH<br/>US</span>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full lg:w-1/2">
          {/* Subheading with Hero Red Line */}
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[2px] w-12 bg-red-600"></span>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-red-500">
              Welcome to Webnixora
            </h4>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
           Trusted Partner<br />
            <span className="text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">Digital Agency</span>
          </h2>

          {/* Description Text (Light gray for readability on dark) */}
          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
            Webnixora Agency helps businesses transform ideas into powerful visuals, websites, 
            and marketing strategies. We provide creative, modern, and brand-focused services 
            tailored to meet the unique needs of businesses.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* CTA Buttons */}
            <div className="flex flex-col gap-4">
               <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all flex items-center justify-center gap-2 group">
                 Explore More <span className="group-hover:translate-x-1 transition-transform">→</span>
               </button>
               <button className="border border-red-600/50 text-red-500 hover:bg-red-600 hover:text-white font-bold py-4 px-8 rounded transition-all">
                 Get in Touch ↗
               </button>
            </div>

            {/* Feature List (Glassmorphism effect) */}
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-xl">
              <ul className="space-y-4">
                {[
                  "Expert Development",
                  "Strategy & Growth",
                  "Creative UI/UX",
                  "Result-Driven Marketing"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-red-600 rotate-45"></div>
                    <span className="text-gray-200 font-semibold text-sm uppercase tracking-wider">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WebnixoraAboutDark;