import React from 'react';
import stackImage from '../assets/about/priyadarshani-avatar.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M64 4c-32.9 0-31.5 14.2-31.5 14.2h15.2s1.4-8.8 16.3-8.8 16.2 7.7 16.2 13.9v10.9H44.6S28 35.8 28 51.5v22.8c0 15.7 14.9 15.2 14.9 15.2h8.9V79c0-10.2 8.3-19.1 19.1-19.1h13.1c10.8 0 19.1-8.3 19.1-19.1V27.7C103.1 12 88.2 4 64 4zm-14.8 6.9c2.4 0 4.4 2 4.4 4.4s-2 4.4-4.4 4.4-4.4-2-4.4-4.4 2-4.4 4.4-4.4z"/>
      <path fill="#FFE873" d="M64 124c32.9 0 31.5-14.2 31.5-14.2H80.3s-1.4 8.8-16.3 8.8-16.2-7.7-16.2-13.9V93.8h35.6S100 92.2 100 76.5V53.7c0-15.7-14.9-15.2-14.9-15.2h-8.9v10.5c0 10.2-8.3 19.1-19.1 19.1H44c-10.8 0-19.1 8.3-19.1 19.1v13.1c0 15.7 14.9 23.8 39.1 23.8zm14.8-6.9c-2.4 0-4.4-2-4.4-4.4s2-4.4 4.4-4.4 4.4 2 4.4 4.4-2 4.4-4.4 4.4z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const SqlIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128" fill="none">
      {/* Database Cylinder Style */}
      <path d="M16 28C16 18.06 48 18 64 18C80 18 112 18.06 112 28M16 28V52C16 61.94 48 62 64 62C80 62 112 61.94 112 52V28M16 28C16 37.94 48 38 64 38C80 38 112 37.94 112 28" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 52V76C16 85.94 48 86 64 86C80 86 112 85.94 112 76V52M16 52C16 61.94 48 62 64 62C80 62 112 61.94 112 52" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 76V100C16 109.94 48 110 64 110C80 110 112 109.94 112 100V76M16 76C16 85.94 48 86 64 86C80 86 112 85.94 112 76" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">SQL</span>
  </div>
);

const PowerBiIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      {/* Power BI Icon Columns */}
      <rect x="20" y="70" width="22" height="40" rx="3" fill="#F2C811" />
      <rect x="53" y="40" width="22" height="70" rx="3" fill="#F2B205" />
      <rect x="86" y="10" width="22" height="100" rx="3" fill="#ECA200" />
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Power BI</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Priyadarshani Padhy — Data Analytics & Data Science Professional" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
 
        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <SqlIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PowerBiIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
