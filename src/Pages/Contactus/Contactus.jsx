import Header from "../../Layout/Header/Header"
import React from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

const Contactus = () => {
  return (
    <section className="bg-[#0a0a1a] py-24 px-6 md:px-12 lg:px-24 text-white relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[2px] w-8 bg-red-600"></span>
            <h4 className="text-xs font-bold uppercase tracking-widest text-red-500">Contact Us</h4>
            <span className="h-[2px] w-8 bg-red-600"></span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black">
            Get In <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.4)]">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Form */}
          <div className="bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="How can we help?"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Your message here..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-white resize-none"
                ></textarea>
              </div>

              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-all transform hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side: Map & Info */}
          <div className="space-y-8">
            {/* Contact Details Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4">
               <div className="flex items-center gap-4 bg-white/5 p-5 rounded-xl border border-white/5">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600"><FaMapMarkerAlt size={20}/></div>
                  <div>
                    <h5 className="font-bold">Location</h5>
                    <p className="text-gray-400 text-sm">Bangla Gogera, Punjab, Pakistan</p>
                  </div>
               </div>
               <div className="flex items-center gap-4 bg-white/5 p-5 rounded-xl border border-white/5">
                  <div className="bg-red-600/20 p-3 rounded-lg text-red-600"><FaEnvelope size={20}/></div>
                  <div>
                    <h5 className="font-bold">Email Us</h5>
                    <p className="text-gray-400 text-sm">info@webnixora.com</p>
                  </div>
               </div>
            </div>

            {/* Google Map Integration */}
            <div className="w-full h-[350px] rounded-2xl overflow-hidden border border-white/10 grayscale-[0.8] hover:grayscale-0 transition-all duration-500 shadow-2xl">
              <iframe 
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3420.2541245648!2d73.30!3d31.00!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDAwJzAwLjAiTiA3M8KwMTgnMDAuMCJF!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contactus