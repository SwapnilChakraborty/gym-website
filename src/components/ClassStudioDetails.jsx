import React from 'react';

const ClassStudioDetails = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
      <div className="w-full md:w-1/2 text-black">
        <h2 className="text-5xl md:text-8xl font-black uppercase leading-none tracking-tighter mb-8">
          Class <br /> Studio
        </h2>
        <p className="text-lg text-black/60 max-w-md mb-12 leading-relaxed">
          Use this space to highlight your most popular classes. Maximize your results with our flagship class studio sessions.
        </p>
        <button className="bg-black text-white px-10 py-4 font-black uppercase tracking-widest hover:bg-lime-gym hover:text-black transition-all transform hover:scale-105 active:scale-95">
          Try Our Classes
        </button>
      </div>

      <div className="w-full md:w-1/2 relative">
        <div className="absolute -top-10 -left-10 w-40 h-40 border-l-8 border-t-8 border-lime-gym -z-0 hidden md:block"></div>
        <img 
          src="/images/class-studio.png" 
          alt="Class Studio" 
          className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700 relative z-10 shadow-2xl"
        />
        <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r-8 border-b-8 border-lime-gym -z-0 hidden md:block"></div>
      </div>
    </section>
  );
};

export default ClassStudioDetails;
