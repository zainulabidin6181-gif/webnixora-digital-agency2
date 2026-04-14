import Header from '../../Layout/Header/Header';
import React from 'react';
import { FaChartLine, FaLightbulb, FaHandshake, FaUserTie } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Digital Growths",
      desc: "We empower your business with data-driven digital strategies that enhance visibility, engagement, and long-term success.",
      icon: <FaChartLine className="text-4xl text-red-600" />,
    },
    {
      title: "Digital Solutions",
      desc: "From website design to digital marketing, we craft customized solutions that help your brand grow in the digital world.",
      icon: <FaLightbulb className="text-4xl text-red-600" />,
    },
    {
      title: "Best Consultancy",
      desc: "Our expert advisors guide you with result-oriented strategies that align perfectly with your goals and market trends.",
      icon: <FaHandshake className="text-4xl text-red-600" />,
    },
    {
      title: "Expert Developers",
      desc: "Our development team turns your ideas into functional, scalable, and high performing digital products that leave a lasting impression.",
      icon: <FaUserTie className="text-4xl text-red-600" />,
    }
  ];

  return (
    <section className="bg-[#0a0a1a] py-20 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center ">
        
        {/* Left Content Area */}
        <div className="w-full lg:w-2/5 animate__animated animate__fadeInLeft">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[2px] w-10 bg-red-600"></span>
            <h4 className="text-sm font-bold uppercase tracking-widest text-red-500">
              Why Choose Us
            </h4>
            <span className="h-[2px] w-10 bg-red-600"></span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
          Commitment Meets <br />
            <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.4)]">
             Global Standards
            </span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            At <span className="text-white font-semibold">Webnixora Agency</span>, we don't just design — we create experiences that drive measurable growth. Our expertise combines creative innovation, technical precision, and marketing intelligence.
          </p>

          <p className="text-gray-300 font-medium mb-8">Let's take your brand to the next level.</p>

          <button className="bg-red-600 hover:bg-white hover:text-red-600 text-white font-bold py-4 px-10 rounded shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
            Contact Now <span className="inline-block group-hover:translate-x-2 transition-transform ml-2">→</span>
          </button>
        </div>

        {/* Right Features Grid */}
        <div className="w-full lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-red-600/50 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-600/10 blur-[50px] group-hover:bg-red-600/20 transition-all"></div>
              
              <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-red-500 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
                {item.desc}
              </p>

              {/* Bottom Line Decoration */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-red-600 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;