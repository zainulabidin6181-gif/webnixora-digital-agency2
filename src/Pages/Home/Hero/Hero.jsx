import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { MoveRight, ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#FFF1F1] overflow-hidden flex items-center bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 min-h-screen">
      {/* Background Decorative Cloud/Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-200/50 blur-[120px] rounded-full z-0" />

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Content */}
        <div className="space-y-6 animate__animated animate__fadeInLeft">
         
          <div className="flex items-center gap-2 text-red-600 font-semibold uppercase tracking-wider">
            <span className="bg-red-600 w-6 h-[2px]"></span>
            Welcome To Webnixora
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-100 leading-tight">
          Trusted Partner <br />
            <span className="text-red-600 font-extrabold">Digital Agency</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-lg leading-relaxed">
         Webnixora Agency supports businesses in transforming ideas into impactful visuals, high-quality websites, and result-driven marketing strategies. We provide modern and customized solutions for every brand.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            {/* Primary Button */}
            <button className="flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200">
              Explore Our Services <MoveRight size={20} />
            </button>

            {/* Secondary Button */}
            <button className="flex items-center gap-2 border-2 border-red-600 text-red-600 px-8 py-4 rounded-sm font-bold hover:bg-red-50 transition-all">
              Get a Free Consultation <ArrowUpRight size={20} />
            </button>
          </div>

          {/* Satisfied Clients Part */}
          <div className="flex items-center gap-4 pt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-300 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="client" />
                </div>
              ))}
            </div>
            <p className="font-bold text-gray-300 text-lg">200+ Satisfied Clients</p>
          </div>
        </div>

        {/* Right Image Part */}
        <div className="relative flex justify-center items-center">
          {/* Main Image Container */}
          <div className="relative z-10 w-full max-w-md animate__animated animate__bounceInRight">
             {/* Yahan aap apni image ka path dein */}
            <img 
              src="zani.png" 
              alt="Webnixora Founder" 
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>

          {/* Floating Paper Plane Icon (Decorative) */}
          <div className="absolute top-20 left-0 animate-pulse">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" className="text-red-300 rotate-12">
              <path d="M22 2L2 9L11 13L19 22L22 2Z" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4"/>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;