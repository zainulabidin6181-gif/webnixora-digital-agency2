import Header from "../../Layout/Header/Header"
import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const OurTeam = () => {
  const teamMembers = [
    {
      name: "Zain Ul Abidin",
      role: "CEO",
      image: "Zain Ul Abidin.jpg", // Replace with your actual image path
    },
    {
      name: "Mazher Freed",
      role: "Web Developer",
      image: "Mazher.jpg",
    },
    {
      name: "Jan Muhmmad",
      role: "WordPress Developer",
      image: "jan.jpeg",
    },
    {
      name: "CH Abdullah",
      role: "Digital Marketer",
      image: "Abdullah.jpeg",
    }
  ];

  return (
    <section className="bg-[#0a0a1a] py-20 px-6 md:px-12 lg:px-24 text-white">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Subheading */}
        <div className="flex items-center justify-center gap-3 mb-4 animate__animated animate__fadeInLeft">
          <span className="h-[2px] w-8 bg-red-600"></span>
          <h4 className="text-xs font-bold uppercase tracking-widest text-red-600 animate__animated animate__fadeInLeft">
            Our Team
          </h4>
          <span className="h-[2px] w-8 bg-red-600"></span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl md:text-5xl font-black mb-16 animate__animated animate__fadeInLeft">
          The Minds <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.3)]">Behind The Growth</span>
        </h2>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center group">
              
              {/* Image Container */}
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl mb-6 border border-white/10 group-hover:border-red-600/50 transition-all duration-500 animate__animated animate__fadeInLeft">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover  group-hover:scale-110 transition-all duration-700"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-200 transition-opacity duration-500"></div>
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">
                {member.name}
              </h3>
              <p className="text-gray-400 text-sm font-medium mb-4 italic uppercase tracking-wider">
                {member.role}
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { icon: <FaFacebookF />, link: "" },
                  { icon: <FaTwitter />, link: "#" },
                  { icon: <FaLinkedinIn />, link: "#" }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xs hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>

              {/* Decorative Line under each member */}
              <div className="w-12 h-[2px] bg-red-600 mt-6 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;