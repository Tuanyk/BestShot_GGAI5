
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-green-50 to-slate-50 pt-20 pb-20 md:pt-32 md:pb-24">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-20"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
              Take Your Best Shot.
              <span className="block text-green-600">Every Single Day.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0">
              Join the daily hole-in-one challenge, compete against golfers worldwide, and climb the ranks with our hyper-realistic 3D golf simulator.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start space-x-4">
              <a href="#download" className="inline-block bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105">
                Download for Free
              </a>
            </div>
          </div>
          <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
             <img 
                src="https://picsum.photos/seed/golfapp/800/800"
                alt="Best Shot App Preview" 
                className="rounded-3xl shadow-2xl mx-auto transform lg:rotate-3 transition-transform duration-500 hover:rotate-0 hover:scale-105"
             />
             <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-green-200 rounded-full opacity-50 blur-2xl animate-pulse"></div>
             <div className="absolute -top-8 -right-8 w-48 h-48 bg-sky-200 rounded-full opacity-50 blur-2xl animate-pulse animation-delay-4000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
