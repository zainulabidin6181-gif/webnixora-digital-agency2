import Header from '../Header/Header';
import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaBehance, FaTiktok, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a1a] text-white pt-20 pb-10 px-6 md:px-12 lg:px-24 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Brand Profile */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tighter italic">
              WEBNIX<span className="text-red-600">ORA</span>
            </h2>
            <p className="text-gray-400 leading-relaxed text-sm">
             We build impactful, high-performance, and results-driven strategies crafted to accelerate growth for ambitious companies.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 border-b-2 border-red-600 w-fit">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-red-600 transition-colors">About us</a></li>
              <li><a href="/services" className="hover:text-red-600 transition-colors">Our Services</a></li>
              <li><a href="/team" className="hover:text-red-600 transition-colors">Our Team</a></li>
              <li><a href="/contact" className="hover:text-red-600 transition-colors">Contact us</a></li>
            </ul>
          </div>

          {/* 3. Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 border-b-2 border-red-600 w-fit">Services</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-red-600 transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Graphic Design</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">WordPress Development</a></li>
            </ul>
          </div>

          {/* 4. Contact Info & Socials */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold mb-8 border-b-2 border-red-600 w-fit">Contact</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-red-600" />
                <span>Bangla Gogera Punjab, Pakistan</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-red-600" />
                <span>info@webnixora.com</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-red-600" />
                <span>+92 3126181459</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4">
              <h5 className="text-sm font-bold mb-4 uppercase tracking-widest">Social Links</h5>
              <div className="flex gap-3">
                {[
                  { icon: <FaFacebookF />, link: "#" },
                  { icon: <FaInstagram />, link: "#" },
                  { icon: <FaLinkedinIn />, link: "#" },
                  { icon: <FaBehance />, link: "#" },
                  { icon: <FaTiktok />, link: "#" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Copyright Reserved by <span className="text-red-600 font-semibold">webnixora.com</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;