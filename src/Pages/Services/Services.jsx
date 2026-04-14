import Header from "../../Layout/Header/Header"
import React from 'react';
import { FaPalette, FaChartLine, FaWordpress, FaCode, FaArrowRight } from 'react-icons/fa';

const WebnixoraServices = () => {
  const services = [
    { id: '01', title: 'Graphic Design', icon: <FaPalette /> },
    { id: '02', title: 'Digital Marketing', icon: <FaChartLine /> },
    { id: '03', title: 'WordPress Development', icon: <FaWordpress /> },
    { id: '04', title: 'Web Development', icon: <FaCode /> },
  ];

  return (
    <section className="bg-[#0a0a1a] text-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Subheading */}
        <div className="flex items-center gap-3 mb-4 animate__animated animate__fadeInLeft">
          <span className="h-[2px] w-8 bg-red-600"></span>
          <h4 className="text-xs font-bold uppercase tracking-widest text-red-600">
            Our Services
          </h4>
          <span className="h-[2px] w-8 bg-red-600"></span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-5xl font-extrabold mb-16 leading-tight animate__animated animate__fadeInLeft">
          Redefine Your Presence  With <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            Tailored 
          </span> 
          <span className="text-red-600 ml-3 drop-shadow-[0_0_10px_rgba(220,38,38,0.3)]">
           Marketing Systems 
          </span>
        </h2>

        {/* Services List */}
        <div className="mt-10 animate__animated animate__fadeInLeft">
          {services.map((service, index) => (
            <div key={service.id} className="group">
              {/* Star Divider */}
              <div className="flex items-center justify-center w-full">
                <div className="flex-grow h-[1px] bg-gray-800 group-hover:bg-red-900/50 transition-colors"></div>
                <span className="px-4 text-red-600 text-3xl opacity-50 group-hover:opacity-100 group-hover:scale-125 transition-all">
                  ★
                </span>
                <div className="flex-grow h-[1px] bg-gray-800 group-hover:bg-red-900/50 transition-colors"></div>
              </div>

              {/* Service Item */}
              <div className="flex items-center justify-between py-10 px-4 cursor-pointer hover:bg-white/5 transition-all duration-300 rounded-lg group">
                <div className="flex items-center gap-6">
                  {/* Icon */}
                  <div className="text-3xl text-red-600 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  {/* Title */}
                  <h3 className="text-2xl md:text-4xl font-bold text-gray-200 group-hover:text-white transition-colors">
                    <span className="text-red-600 mr-4 text-xl italic font-light opacity-0 group-hover:opacity-100 transition-opacity">
                      {service.id}
                    </span>
                    {service.title}
                  </h3>
                </div>

                {/* Arrow Icon Circle */}
                <div className="w-12 h-12 rounded-full border border-red-600/30 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300 transform group-hover:rotate-[-45deg]">
                  <FaArrowRight className="text-red-600 group-hover:text-white" />
                </div>
              </div>

              {/* Final Bottom Divider for the last item */}
              {index === services.length - 1 && (
                <div className="flex items-center justify-center w-full">
                   <div className="flex-grow h-[1px] bg-gray-800"></div>
                   <span className="px-4 text-red-600 text-xs opacity-50">★</span>
                   <div className="flex-grow h-[1px] bg-gray-800"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebnixoraServices;